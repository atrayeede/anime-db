// src/components/SearchBar.jsx
import { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 flex justify-center gap-2">
      <input
        type="text"
        placeholder="Search for an anime..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full max-w-sm rounded-md border-2 border-slate-700 bg-slate-800 p-2 text-white focus:border-sky-500 focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-md bg-sky-600 px-4 py-2 font-bold text-white hover:bg-sky-500"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;