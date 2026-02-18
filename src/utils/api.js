/**
 * Open Library API Service
 * Handles all API requests to Open Library
 */
class OpenLibraryAPI {
  constructor() {
    this.baseUrl = 'https://openlibrary.org';
    this.coversBaseUrl = 'https://covers.openlibrary.org/b/id';
  }    

  /**
   * Search books by query
   * @param {string} query - Search query (title, author, keyword)
   * @param {number} limit - Maximum number of results (default: 40)
   * @returns {Promise<Array>} - Array of book objects
   */
  
  async searchBooks(query, limit = 40) {

    const qTrim = query.trim()
    if (!query || qTrim === '') {
      return [];
    }

    // The minimum query length is 3 characters for Open Library
    if (qTrim.length < 3) {
      console.log('Query too short for Open Library API');
      return [];
    }

    try {
      const encodedQuery = encodeURIComponent(qTrim);
      const url = `${this.baseUrl}/search.json?q=${encodedQuery}&limit=${limit}`;
      
      const response = await fetch(url);
      
      if (!response.ok) {              
        if (response.status === 422) {
          throw new Error('Search query is too short. Please enter at least 3 characters.');
        }
        throw new Error(`API Error: ${response.status}`);
      }
      
      const data = await response.json();
      return data.docs || [];
    } 
    catch (error) {
      console.error('Error fetching books from Open Library:', error);
      if (error.message.includes('too short')) {
        throw new Error('Please enter at least 3 characters to search.');
      } else if (error.message.includes('Failed to fetch') || error.message.includes('Network')) {
        throw new Error('Network error. Please check your connection.');
      } else {
        throw new Error('Failed to fetch books. Please try a different search.');
      }
    }
  }

  /**
   * Get cover image URL for a book
   * @param {number} coverId - Cover ID from Open Library
   * @param {string} size - Image size: 'S' (small), 'M' (medium), 'L' (large)
   * @returns {string|null} - Cover URL or null if no coverId
   */
  getCoverUrl(coverId, size = 'M') {
    if (!coverId) return null;
    return `${this.coversBaseUrl}/${coverId}-${size}.jpg`;
  }

  /**
   * Format book data for display
   * @param {Object} bookData - Raw book data from API
   * @returns {Object} - Formatted book object
   */
  formatBookData(bookData) {
    return {
      id: bookData.key,
      title: bookData.title || 'Unknown Title',
      authors: bookData.author_name || ['Unknown Author'],
      firstPublishYear: bookData.first_publish_year || 'Unknown',
      coverId: bookData.cover_i,
      coverUrl: this.getCoverUrl(bookData.cover_i),
      // Store raw data for favorites
      rawData: bookData
    };
  }
}

export default OpenLibraryAPI;