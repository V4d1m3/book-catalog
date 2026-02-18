import OpenLibraryAPI from './utils/api.js';
import StorageService from './utils/storage.js';
import ThemeManager from './components/themeManager.js';
import BookCard from './components/bookCard.js';
import { debounce } from './utils/debounce.js';
import AppState from './core/appState.js';
import UIManager from './core/uiManager.js';
import BookManager from './core/bookManager.js';
import SearchManager from './core/searchManager.js';

import './styles/style.css';

class BookCatalogApp {
  constructor() {
    // Initialize services
    this.api = new OpenLibraryAPI();
    this.storage = new StorageService();
    this.themeManager = new ThemeManager();
    this.bookCard = new BookCard();
    
    // Initialize state first
    this.state = new AppState();
    this.state.init(this.storage);
    
    // Initialize UI
    this.ui = new UIManager();
    
    // Create managers
    this.bookManager = new BookManager(this.ui, this.bookCard, this.storage, this.state);
    this.searchManager = new SearchManager(this.api, this.ui, this.bookManager, this.state);
    
    // Connect callbacks
    this.bookManager.setToggleFavoriteCallback(this.toggleFavorite.bind(this));
      
    // Initialize app
    this.init();
  }

  /* 
    Initialize application
  */
  init() {
    this.ui.cacheDOM();
    this.initTheme();
    this.setupEventListeners();
    this.updateTabCounts();
    this.bookManager.renderFavorites();
    this.searchManager.loadDefaultBooks();
  }

  /* 
    Initialize theme manager
  */
  initTheme() {
    this.themeManager.init(this.storage);
  }

  /* 
    Setup all event listeners
  */
  setupEventListeners() {
    const elements = this.ui.getElements();
    
    // Search button
    elements.searchBtn.addEventListener('click', () => this.searchManager.handleSearch());
    
    // Search input with debounce
    const debouncedSearch = debounce(() => this.searchManager.handleSearch(), 500);
    elements.searchInput.addEventListener('input', debouncedSearch);
    elements.searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.searchManager.handleSearch();
    });
    
    // Tab switching
    elements.tabBtns.forEach(tab => {
      tab.addEventListener('click', () => this.switchTab(tab.dataset.tab));
    });
    
    // Author filter
    elements.authorFilter.addEventListener('change', () => this.searchManager.filterByAuthor());
  }

  /** Toggle book favorite status
    @param {Object} book - Book to toggle
  */
  toggleFavorite(book) {
    if (this.storage.isFavorite(book.id)) {
      this.storage.removeFromFavorites(book.id);
    } else {
      this.storage.addToFavorites(book);
    }
    
    // Update UI
    this.bookManager.renderFavorites();
    this.bookManager.updateBookCardInSearch(book.id);
    this.updateTabCounts();
  }

  /**
    Switch between tabs
    @param {string} tabName - Tab to switch to
  */
  switchTab(tabName) {
    const elements = this.ui.getElements();
    
    // Update active tab button
    elements.tabBtns.forEach(tab => {
      tab.classList.toggle('active', tab.dataset.tab === tabName);
    });
    
    // Show active content section
    elements.tabSections.forEach(section => {
      section.classList.toggle('active', section.id === tabName);
    });
    
    // Handle tab content
    if (tabName === 'favorites') {
      this.bookManager.renderFavorites();
    } else if (tabName === 'search') {
      this.searchManager.restoreSearchResults();
    }
  }

  /*
    Update tab counts
  */
  updateTabCounts() {
    this.ui.updateTabCounts(
      this.state.getCurrentBooks().length,
      this.storage.getFavorites().length
    );
  }
}

// Initialize app when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  new BookCatalogApp();
});