//Theme Manager Component
//Handles theme switching

class ThemeManager {

  constructor() {
    this.themeToggle = document.getElementById('theme-toggle');
    this.themeIcon = document.getElementById('theme-icon');
    this.storage = null;
    this.currentTheme = 'light';
  }

  /**
   * Initialize theme manager
   * @param {StorageService} storageService - Storage service instance
   */
  init(storageService) {

    this.storage = storageService;
    this.currentTheme = this.storage.getTheme();
    this.applyTheme();
    this.setupEventListeners();
  }

  /**
   * Apply current theme to the document
   */
  applyTheme() {

    document.documentElement.setAttribute('data-theme', this.currentTheme);
    
    if (this.themeIcon) {
      this.themeIcon.src = this.currentTheme === 'light' ? '/assets/sun.svg' : '/assets/moon.svg';
      this.themeIcon.alt = this.currentTheme === 'light' ? 'Light mode' : 'Dark mode';
    }
    
    // Save to storage
    if (this.storage) {
      this.storage.saveTheme(this.currentTheme);
    }
  }

  /**
   * Setup event listeners for theme toggle
   */
  setupEventListeners() {
    if (this.themeToggle) {
      this.themeToggle.addEventListener('click', () => this.toggleTheme());
    }
  }

  /**
   * Toggle between light and dark themes
   */
  toggleTheme() {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.applyTheme();
  }

  /**
   * Get current theme
   * @returns {string} - Current theme
   */
  getCurrentTheme() {
    return this.currentTheme;
  }
}

export default ThemeManager;