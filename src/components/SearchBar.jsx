import { Search, X } from 'lucide-react';

export default function SearchBar({ query, setQuery, onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-wrapper">
        <Search size={18} className="search-icon" />
        <input
          id="search-input"
          type="text"
          className="search-input"
          placeholder="Cari film atau serial TV..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoComplete="off"
        />
        {query && (
          <button type="button" className="search-clear" onClick={() => setQuery('')} aria-label="Hapus pencarian">
            <X size={16} />
          </button>
        )}
      </form>
    </div>
  );
}
