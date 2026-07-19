# Movie App

A React + Vite web app for discovering and searching movies, powered by [The Movie Database (TMDB)](https://www.themoviedb.org/) API. Search results and trending movies (ranked by search popularity) are tracked using [Appwrite](https://appwrite.io/) as a backend.

![Movie App preview](public/680shots_so.png)

## Features

- Browse popular movies, sorted by popularity
- Search for movies by title with debounced input (no request spam while typing)
- Trending section showing the top 5 most-searched movies, backed by an Appwrite database
- Loading and error states while fetching data

## Tech Stack

- [React 19](https://react.dev/)
- [Vite 7](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Appwrite](https://appwrite.io/) (database for trending search tracking)
- [react-use](https://github.com/streamich/react-use) (`useDebounce`)
- [TMDB API](https://developer.themoviedb.org/) (movie data)

## Getting Started

### Prerequisites

- Node.js installed
- A [TMDB API key](https://developer.themoviedb.org/docs/getting-started)
- An [Appwrite](https://appwrite.io/) project with a database and a collection for storing search counts

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root with the following variables:

```
VITE_API_KEY=your_tmdb_api_key
VITE_APPWRITE_PROJECT_ID=your_appwrite_project_id
VITE_APPWRITE_PROJECT_NAME=your_appwrite_project_name
VITE_APPWRITE_ENDPOINT=your_appwrite_endpoint
VITE_APPWRITE_DATABASE_ID=your_appwrite_database_id
VITE_APPWRITE_TABLE_ID=your_appwrite_collection_id
```

Your Appwrite collection should have documents with the following attributes:

| Attribute    | Type   | Description                          |
| ------------ | ------ | ------------------------------------- |
| `searchTerm` | string | The search query typed by the user   |
| `count`      | number | Number of times this term was searched |
| `movie_id`   | number | TMDB id of the first matching movie  |
| `poster_url` | string | Poster image URL of the first match  |

### Running the App

```bash
npm run dev
```

The app will be available at `http://localhost:5173` by default.

### Other Scripts

```bash
npm run build    # Build for production
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Project Structure

```
src/
├── App.jsx                  # Main app: search, movie list, trending section
├── appwrite.js               # Appwrite client + search tracking logic
├── Components/
│   ├── Search.jsx            # Search input
│   ├── MovieCard.jsx         # Movie card display
│   └── Spinner.jsx           # Loading spinner
├── index.css
└── main.jsx
```
