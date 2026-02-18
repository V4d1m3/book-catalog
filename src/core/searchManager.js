/**
 * Search Manager
 * Handles search operations
 */
class SearchManager {
  constructor(api, uiManager, bookManager, state) {
    this.api = api;
    this.ui = uiManager;
    this.bookManager = bookManager;
    this.state = state;
  }

  /**
   * Handle book search
   */
  async handleSearch() {
    const elements = this.ui.getElements();
    const query = elements.searchInput.value.trim();
    
    if (!query) {
      this.state.setSearchQuery('');
      await this.loadDefaultBooks();
      return;
    }
    
    if (query.length < 3) {
      this.ui.showError('Please enter at least 3 characters to search.');
      return;
    }
    
    if (query === this.state.getSearchQuery() && this.state.getCurrentBooks().length > 0) {
      return;
    }
    
    this.state.setSearchQuery(query);
    
    try {
      this.ui.showLoading();
      this.ui.hideError();
      this.ui.hideEmptySearch();
      
      const rawBooks = await this.api.searchBooks(query);
      const formattedBooks = rawBooks.map(book => this.api.formatBookData(book));
      this.state.setCurrentBooks(formattedBooks);
      
      this.bookManager.renderBooks();
      this.updateAuthorFilter();

      this.ui.updateTabCounts(formattedBooks.length, this.state.getFavorites().length);
        
    } 
    catch (error) {
      console.error('Search error:', error);
      this.ui.showError(error.message || 'Failed to fetch books. Please try again.');
    } 
    finally {
      this.ui.hideLoading();
    }
  }

  /**
   * Load default books when page first loads
   */
  async loadDefaultBooks() {
    try {
      this.ui.showLoading();
      const rawBooks = await this.api.searchBooks('popular', 40);
      const formattedBooks = rawBooks.map(book => this.api.formatBookData(book));
      this.state.setCurrentBooks(formattedBooks);
      
      this.bookManager.renderBooks();
      this.updateAuthorFilter();
        
      this.ui.updateTabCounts(formattedBooks.length, this.state.getFavorites().length);
    } 
    catch (error) {
      console.error('Error loading default books:', error);
      this.ui.showEmptySearchState();
    } 
    finally {
      this.ui.hideLoading();
    }
  }

  /**
   * Update author filter dropdown
   */
  updateAuthorFilter() {
    const elements = this.ui.getElements();
    const currentBooks = this.state.getCurrentBooks();
    
    const authors = [...new Set(
      currentBooks
        .filter(book => book.authors && book.authors.length > 0)
        .flatMap(book => book.authors)
        .sort()
    )];
    
    elements.authorFilter.innerHTML = '<option value="">All Authors</option>';
    authors.forEach(author => {
      const option = document.createElement('option');
      option.value = author;
      option.textContent = author;
      elements.authorFilter.appendChild(option);
    });
  }

  /**
   * Filter books by selected author
   */
  filterByAuthor() {
    const elements = this.ui.getElements();
    const selectedAuthor = elements.authorFilter.value;
    
    if (!selectedAuthor) {
      this.bookManager.renderBooks();
      this.ui.updateTabCounts(this.state.getCurrentBooks().length, this.state.getFavorites().length);
      return;
    }
    
    const filteredBooks = this.state.getCurrentBooks().filter(book => 
      book.authors && book.authors.includes(selectedAuthor)
    );
    
    this.bookManager.renderBooks(filteredBooks);
    this.ui.updateTabCounts(filteredBooks.length, this.state.getFavorites().length);
  }

  /**
   * Restore search results when switching back to search tab
   */
  restoreSearchResults() {
    if (this.state.getCurrentBooks().length > 0) {
      this.bookManager.renderBooks();
    } else {
      this.loadDefaultBooks();
    }
  }
}

export default SearchManager;