
//Book Card Component
//Creates and manages book card UI
class BookCard {
  /**
   * Create a book card element
   * @param {Object} book - Book data
   * @param {boolean} isFavorite - Whether book is in favorites
   * @param {Function} onToggleFavorite - Callback for favorite toggle
   * @returns {HTMLElement} - Book card DOM element
   */
  create(book, isFavorite, onToggleFavorite) {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.dataset.id = book.id;
    
    // Create card HTML
    card.innerHTML = this.createCardHTML(book, isFavorite);
    
    // Add event listeners
    this.addEventListeners(card, book, onToggleFavorite);
    
    return card;
  }

  /**
   * Create HTML for book card
   * @private
   */
  createCardHTML(book, isFavorite) {
    const coverHtml = this.createCoverHTML(book);
    const authorsText = this.formatAuthors(book.authors);
    
    return `
      <div class="book-cover">
          ${coverHtml}
      </div>
      <div class="book-info">
        <h4 class="book-title" title="${this.escapeHtml(book.title)}">
          ${this.truncateText(book.title, 60)}
        </h4>
        <p class="book-author" title="${this.escapeHtml(authorsText)}">
          ${this.truncateText(authorsText, 40)}
        </p>
        <p class="book-year">${book.firstPublishYear}</p>
        <div class="book-actions">
          <button class="fav-btn ${isFavorite ? 'active' : ''}" 
              data-book-id="${book.id}"
              aria-label="${isFavorite ? 'Remove from favorites' : 'Add to favorites'}">
            <img src="/assets/heart.svg" alt="Heart" class="fav-icon">
            ${isFavorite ? 'Remove' : 'Add to Favorites'}
          </button>
        </div>
      </div>
    `;
  }

  /**
    Create cover HTML (image or placeholder)
    @private
  */
  createCoverHTML(book) {
    if (book.coverUrl) {
        
      return `<img src="${book.coverUrl}" 
              alt="${this.escapeHtml(book.title)}" 
              loading="lazy"
              class="book-cover-img"
              onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\'no-cover\'><img src=\'/assets/book.svg\' alt=\'No Cover\'><span>No Cover</span></div>';">`;
    }
    
    // No cover - show placeholder
    return `
      <div class="no-cover">
        <img src="/assets/book.svg" alt="No Cover">
        <span>No Cover</span>
      </div>
    `;
  }

  /**
   * Format authors array into string
   * @private
   */
  formatAuthors(authors) {
    if (!authors || authors.length === 0) return 'Unknown Author';
    if (authors.length === 1) return authors[0];
    if (authors.length === 2) return `${authors[0]} and ${authors[1]}`;
    return `${authors[0]} and ${authors.length - 1} others`;
  }

  /**
   * Add event listeners to card
   * @private
   */
  addEventListeners(card, book, onToggleFavorite) {
    const favBtn = card.querySelector('.fav-btn');
    if (favBtn) {
      favBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggleFavorite(book);
      });
    }
  }

  /**
   * Truncate text with ellipsis
   * @private
   */
  truncateText(text, maxLength) {
    if (!text || text.length <= maxLength) return text || '';
    return text.substring(0, maxLength) + '...';
  }

  /**
   * Escape HTML special characters
   * @private
   */
  escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

export default BookCard;