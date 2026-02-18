/**
 * UI Manager
 * Handles DOM element caching and UI state methods
 */
class UIManager {
  constructor() {
    this.elements = {};
  }

  /**
   * Cache all DOM elements
   */
  cacheDOM() {
    this.elements = {
      // Search elements
      searchInput: document.getElementById('search-input'),
      searchBtn: document.getElementById('search-btn'),
      authorFilter: document.getElementById('author-filter'),
      
      // Tab elements
      tabBtns: document.querySelectorAll('.tab-btn'),
      tabSections: document.querySelectorAll('.content-section'),
      
      // Content elements
      booksGrid: document.getElementById('books-grid'),
      favoritesGrid: document.getElementById('favorites-grid'),
      loadingElement: document.getElementById('loading'),
      errorElement: document.getElementById('error'),
      emptySearch: document.getElementById('empty-search'),
      emptyFavorites: document.getElementById('empty-favorites'),
      
      // Count elements
      searchCount: document.getElementById('search-count'),
      favoritesCount: document.getElementById('favorites-count')
    };
    return this.elements;
  }

  /**
   * Get cached elements
   * @returns {Object}
   */
  getElements() {
    return this.elements;
  }

  // ===== UI STATE METHODS =====
  showLoading() {
    this.elements.loadingElement.style.display = 'flex';
  }

  hideLoading() {
    this.elements.loadingElement.style.display = 'none';
  }

  showError(message) {
    this.elements.errorElement.textContent = message;
    this.elements.errorElement.style.display = 'block';
  }

  hideError() {
    this.elements.errorElement.style.display = 'none';
  }

  showEmptySearchState() {
    this.elements.emptySearch.style.display = 'block';
    this.elements.booksGrid.innerHTML = '';
    this.hideError();
  }

  hideEmptySearch() {
    this.elements.emptySearch.style.display = 'none';
  }

  /**
   * Update tab counts
   * @param {number} searchCount 
   * @param {number} favoritesCount 
   */
  updateTabCounts(searchCount, favoritesCount) {
    this.elements.searchCount.textContent = searchCount;
    this.elements.favoritesCount.textContent = favoritesCount;
  }
}

export default UIManager;