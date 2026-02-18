# Book Catalog

A simple web application for searching books using the Open Library API, viewing results, and managing favorite books with localStorage persistence.

## Task

This project implements a book catalog application according to the requirements specified in the task document. The application allows users to:
- Search books by title, author, or keyword
- View book cards with cover images, titles, authors, and publication years
- Add books to favorites with localStorage persistence
- Filter books by author
- Switch between light and dark themes
- Search books in real-time with debounce

## How to Run the App

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Build

Build the application for production:
```bash
npm run build
```

The optimized build will be generated in the `dist` folder with:
- `index.html` - Main HTML file
- `assets/` - Folder containing optimized JavaScript and CSS files
- `assets/` - Folder containing SVG icons and images

### Preview Production Build

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
testTask/
├── src/                 # Source code
│   ├── components/      # UI components
│   │   ├── bookCard.js      # Book card component
│   │   └── themeManager.js  # Theme switching component
│   ├── core/      
│   │   ├── appState.js      # Handles application state
│   │   ├── bookManager.js     # Handles book rendering and manipulation
│   │   ├── searchManager.js     # Handles search operations
│   │   └── uiManager.js      # Handles DOM element caching and UI state methods
│   ├── public/
│   │   └── assets/              # Static assets (SVG icons)
│   │       ├── book.svg
│   │       ├── heart.svg
│   │       ├── moon.svg
│   │       ├── search.svg
│   │       └── sun.svg
│   ├── styles/          # CSS styles
│   │   └── style.css        # Main stylesheet
│   ├── utils/           # Utility modules
│   │   ├── api.js           # Open Library API service
│   │   ├── debounce.js     # Debounce utility
│   │   └── storage.js      # localStorage service
│   ├── index.html       # Main HTML template
│   └── index.js         # Main application logic
├── dist/                # Production build (generated)
├── node_modules/        # Dependencies
├── package.json         # Project configuration
├── vite.config.js       # Vite build configuration
└── README.md           # This file
```

### Directory Descriptions

- **src/public/assets/** - Contains static SVG icons used throughout the application (book, heart, search, theme icons)
- **src/components/** - Contains reusable UI components (BookCard for rendering book cards, ThemeManager for theme switching)
- **src/core/** - Contains core application logic modules (AppState for state management, BookManager for book operations,
                  SearchManager for search functionality, UIManager for DOM manipulation)
- **src/styles/** - Contains CSS stylesheets with theme variables and responsive design
- **src/utils/** - Contains utility modules for API calls, debounce functionality, and localStorage management
- **dist/** - Generated folder containing the optimized production build (HTML, JS, and assets)

## Features

- ✅ Book search using Open Library API
- ✅ Book cards with cover images, titles, authors, and publication years
- ✅ Favorites management with localStorage persistence
- ✅ Author filtering
- ✅ Light/Dark theme switching
- ✅ Real-time search with debounce
- ✅ Responsive design (desktop/mobile)
- ✅ Error handling and loading states

## Technologies

- HTML5, CSS3, JavaScript (ES6+)
- Vite (build tool)
- Open Library API
- localStorage for data persistence

