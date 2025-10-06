// src/App.jsx

import { useState, useEffect } from 'react';
import './index.css';
import AnimeGrid from './components/AnimeGrid';
import SearchBar from './components/SearchBar';

function App() {
  const [animeList, setAnimeList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [headerText, setHeaderText] = useState('Top Anime Series');

  // This hook now fetches data based on the searchTerm
  useEffect(() => {
    const fetchAnime = async () => {
      setIsLoading(true);

      // If searchTerm is empty, fetch top anime. Otherwise, fetch search results.
      const endpoint = searchTerm
        ? `https://api.jikan.moe/v4/anime?q=${searchTerm}`
        : 'https://api.jikan.moe/v4/top/anime';
      
      // Update the header text based on the current view
      setHeaderText(searchTerm ? `Results for "${searchTerm}"` : 'Top Anime Series');

      try {
        const response = await fetch(endpoint);
        const data = await response.json();
        setAnimeList(data.data || []); // Ensure animeList is always an array
      } catch (error) {
        console.error("Failed to fetch data:", error);
        setAnimeList([]); // Clear list on error
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnime();
  }, [searchTerm]); // The effect re-runs whenever the searchTerm changes

  return (
    <div className="min-h-screen bg-slate-900 p-4 sm:p-8">
      <header className="text-center">
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">
          Anime Discovery
        </h1>
        {/* The SearchBar updates the searchTerm state when a search is made */}
        <SearchBar onSearch={setSearchTerm} />
      </header>
      <main className="mt-8">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">{headerText}</h2>
        {isLoading ? (
          <p className="mt-8 text-center text-2xl text-white">Loading...</p>
        ) : (
          // The AnimeGrid displays the list of anime, whether it's top-rated or search results
          <AnimeGrid animeList={animeList} />
        )}
      </main>
    </div>
  );
}

export default App;