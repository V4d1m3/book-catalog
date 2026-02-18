/**
 * App State Manager
 * Handles application state
 */
class AppState {
  constructor() {
    this.currentBooks = [];
    this.currentSearchQuery = '';
    this.favorites = [];
    this.storage = null;
  }

  /**
   * Initialize with storage
   * @param {StorageService} storage 
   */
  init(storage) {
    this.storage = storage;
    this.favorites = this.storage.getFavorites();
  }

  /**
   * Update current books
   * @param {Array} books - New books array
   */
  setCurrentBooks(books) {
    this.currentBooks = books;
  }

  /**
   * Get current books
   * @returns {Array}
   */
  getCurrentBooks() {
    return this.currentBooks;
  }

  /**
   * Update search query
   * @param {string} query 
   */
  setSearchQuery(query) {
    this.currentSearchQuery = query;
  }

  /**
   * Get current search query
   * @returns {string}
   */
  getSearchQuery() {
    return this.currentSearchQuery;
  }

  /**
   * Update favorites from storage
   */
  refreshFavorites() {
    if (this.storage) {
      this.favorites = this.storage.getFavorites();
    }
  }

  /**
   * Get favorites
   * @returns {Array}
   */
  getFavorites() {
    return this.favorites;
  }

  /**
   * Check if book is favorite
   * @param {string} bookId 
   * @returns {boolean}
   */
  isFavorite(bookId) {
    return this.storage ? this.storage.isFavorite(bookId) : false;
  }
}

export default AppState;