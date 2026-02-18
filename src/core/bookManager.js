/**
 * Book Manager
 * Handles book rendering and manipulation
 */
class BookManager {
  constructor(uiManager, bookCard, storage, state) {
    this.ui = uiManager;
    this.bookCard = bookCard;
    this.storage = storage;
    this.state = state;
    this.onToggleFavorite = null;
  }

  /**
   * Render books to the grid
   * @param {Array} books - Books to render (optional)
   */
  renderBooks(books = null) {
    const booksToRender = books || this.state.getCurrentBooks();
    const elements = this.ui.getElements();
    
    elements.booksGrid.innerHTML = '';
    
    if (booksToRender.length === 0) {
      this.ui.showError('No books found. Try a different search term.');
      return;
    }
    
    this.ui.hideEmptySearch();
    this.ui.hideError();
    
    const fragment = document.createDocumentFragment();
    
    booksToRender.forEach(book => {
      const isFavorite = this.storage.isFavorite(book.id);
      const card = this.bookCard.create(book, isFavorite, (book) => {
        if (this.onToggleFavorite) {
          this.onToggleFavorite(book);
        }
      });
      fragment.appendChild(card);
    });
    
    elements.booksGrid.appendChild(fragment);
  }

  /**
   * Render favorite books
   */
  renderFavorites() {
    const elements = this.ui.getElements();
    elements.favoritesGrid.innerHTML = '';
    
    const favorites = this.storage.getFavorites();
    
    if (favorites.length === 0) {
      elements.emptyFavorites.style.display = 'block';
    } else {
        elements.emptyFavorites.style.display = 'none';
        
        favorites.forEach(book => {
          const card = this.bookCard.create(book, true, (book) => {
            if (this.onToggleFavorite) {
              this.onToggleFavorite(book);
            }
          });
          elements.favoritesGrid.appendChild(card);
        });
      }
  }

  /**
   * Update book card in search results
   * @param {string} bookId 
   */
  updateBookCardInSearch(bookId) {
    const bookCard = document.querySelector(`.book-card[data-id="${bookId}"]`);
    if (bookCard) {
      const isFavorite = this.storage.isFavorite(bookId);
      const favBtn = bookCard.querySelector('.fav-btn');
      
      favBtn.classList.toggle('active', isFavorite);
      favBtn.innerHTML = `
        <img src="/assets/heart.svg" alt="Heart" class="fav-icon">
        ${isFavorite ? 'Remove' : 'Add to Favorites'}
      `;
      
      favBtn.setAttribute('aria-label', 
        isFavorite ? 'Remove from favorites' : 'Add to favorites'
      );
    }
  }

  /**
   * Set callback for favorite toggle
   * @param {Function} callback 
   */
  setToggleFavoriteCallback(callback) {
    this.onToggleFavorite = callback;
  }
}

export default BookManager;