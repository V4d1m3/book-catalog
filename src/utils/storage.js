/**
 * LocalStorage Service for managing favorites
 */
class StorageService {
  constructor() {
    this.FAVORITES_KEY = 'bookCatalog_favorites';
    this.THEME_KEY = 'bookCatalog_theme';
  }

  /**
   * Get all favorite books from localStorage
   * @returns {Array} - Array of favorite book objects
   */
  getFavorites() {
    try {
      const favorites = localStorage.getItem(this.FAVORITES_KEY);
      return favorites ? JSON.parse(favorites) : [];
    } 
    catch (error) {
      console.error('Error reading favorites from localStorage:', error);
      return [];
    }
  }

  /**
   * Save favorites to localStorage
   * @param {Array} favorites - Array of book objects
   */
  saveFavorites(favorites) {
    try {
      localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(favorites));
    } 
    catch (error) {
      console.error('Error saving favorites to localStorage:', error);
    }
  }

  /**
   * Add a book to favorites
   * @param {Object} book - Book object to add
   */
  addToFavorites(book) {
    const favorites = this.getFavorites();
    
    // Check if book already exists (by Open Library key)
    const exists = favorites.some(fav => fav.id === book.id);
    
    if (!exists) {
      favorites.push(book);
      this.saveFavorites(favorites);
    }
  }

  /**
   * Remove a book from favorites
   * @param {string} bookId - Book ID to remove
   */
  removeFromFavorites(bookId) {
    const favorites = this.getFavorites();
    const updatedFavorites = favorites.filter(book => book.id !== bookId);
    this.saveFavorites(updatedFavorites);
  }

  /**
   * Check if a book is in favorites
   * @param {string} bookId - Book ID to check
   * @returns {boolean} - True if book is favorite
   */
  isFavorite(bookId) {
    const favorites = this.getFavorites();
    return favorites.some(book => book.id === bookId);
  }

  /**
   * Get saved theme from localStorage
   * @returns {string} - 'light' or 'dark'
   */
  getTheme() {
    try {
      const theme = localStorage.getItem(this.THEME_KEY);
      return theme === 'dark' ? 'dark' : 'light';
    } 
    catch (error) {
      console.error('Error reading theme from localStorage:', error);
      return 'light';
    }
  }

  /**
   * Save theme to localStorage
   * @param {string} theme - 'light' or 'dark'
   */
  saveTheme(theme) {
    try {
      localStorage.setItem(this.THEME_KEY, theme);
    } 
    catch (error) {
      console.error('Error saving theme to localStorage:', error);
    }
  }
}

export default StorageService;