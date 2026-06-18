import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Clapperboard, Sparkles, SearchX, AlertCircle, Play } from 'lucide-react';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import MovieDetailModal from './components/MovieDetailModal';

const API_BASE = 'https://api.tvmaze.com';
const DEFAULT_SHOWS = [
  'succession', 'the bear', 'severance', 'the white lotus',
  'beef', 'the last of us', 'ted lasso', 'barry'
];

function App() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedShow, setSelectedShow] = useState(null);
  const [searchedQuery, setSearchedQuery] = useState('');
  const [isSearchResult, setIsSearchResult] = useState(false);

  const loadDefaults = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const randomPicks = DEFAULT_SHOWS.sort(() => 0.5 - Math.random()).slice(0, 8);
      const requests = randomPicks.map((q) =>
        axios.get(`${API_BASE}/search/shows`, { params: { q } })
      );
      const responses = await Promise.all(requests);
      const allShows = responses
        .flatMap((res) => res.data)
        .map((item) => item.show)
        .filter(s => s && s.image); // Only shows with images for that human curated look

      const unique = Array.from(new Map(allShows.map(s => [s.id, s])).values());
      unique.sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0));

      setMovies(unique.slice(0, 12));
      setIsSearchResult(false);
    } catch (err) {
      setError('Maaf, kami kesulitan mengambil data. Coba cek koneksimu sebentar ya.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDefaults();
  }, [loadDefaults]);

  const handleSearch = async (searchQuery) => {
    if (!searchQuery) return;
    setLoading(true);
    setError(null);
    setSearchedQuery(searchQuery);
    setIsSearchResult(true);
    try {
      const res = await axios.get(`${API_BASE}/search/shows`, {
        params: { q: searchQuery },
      });
      const shows = res.data.map((item) => item.show);
      setMovies(shows);
      if (shows.length === 0) setError('empty');
    } catch (err) {
      setError('Aduh, ada masalah saat mencari. Coba lagi beberapa saat lagi ya.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!query.trim()) {
      if (isSearchResult) loadDefaults();
      return;
    }
    const timer = setTimeout(() => handleSearch(query.trim()), 600);
    return () => clearTimeout(timer);
  }, [query]);

  const renderSkeleton = () => (
    <div className="movie-grid">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="movie-card">
          <div className="skeleton-poster" />
          <div className="skeleton-info" style={{ marginTop: 10 }}>
            <div className="skeleton-poster" style={{ height: 20, width: '80%', marginBottom: 10 }} />
            <div className="skeleton-poster" style={{ height: 15, width: '40%' }} />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <div className="logo-icon">
              <Play size={20} fill="currentColor" />
            </div>
            <span className="logo-text">CineSearch</span>
          </div>
          <SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} />
        </div>
      </header>

      {!isSearchResult && !loading && !error && (
        <section className="hero">
          <span className="hero-badge">Curated for you</span>
          <h2 className="hero-title">Temukan tontonan <br /><span className="serif-title">favoritmu</span> selanjutnya.</h2>
          <p className="hero-subtitle">
            Eksplorasi ribuan film dan serial TV terbaik dengan satu sentuhan.
            Dikurasi secara khusus untuk pengalaman menonton yang lebih berkesan.
          </p>
        </section>
      )}

      <main className="main-content">
        <div className="section-header">
          <h3 className="section-title">
            {isSearchResult ? (
              <>Hasil untuk "{searchedQuery}"</>
            ) : (
              <><Sparkles size={20} style={{ color: 'var(--accent)' }} /> Sedang Hangat Minggu Ini</>
            )}
          </h3>
          {!loading && !error && (
            <span className="result-count">{movies.length} ditemukan</span>
          )}
        </div>

        {loading ? (
          renderSkeleton()
        ) : error ? (
          <div className="state-container">
            {error === 'empty' ? <SearchX size={60} opacity={0.5} /> : <AlertCircle size={60} opacity={0.5} />}
            <h2 className="state-title" style={{ marginTop: 20 }}>
              {error === 'empty' ? 'Hening sekali di sini...' : 'Ups! Ada kendala.'}
            </h2>
            <p className="state-text">{error === 'empty' ? `Kami tidak menemukan apa pun untuk "${searchedQuery}". Mungkin coba judul yang lain?` : error}</p>
            {error !== 'empty' && <button onClick={loadDefaults} className="modal-link">Coba Lagi</button>}
          </div>
        ) : (
          <div className="movie-grid">
            {movies.map((show, idx) => (
              <MovieCard key={show.id} show={show} index={idx} onClick={setSelectedShow} />
            ))}
          </div>
        )}
      </main>

      {selectedShow && (
        <MovieDetailModal show={selectedShow} onClose={() => setSelectedShow(null)} />
      )}
    </div>
  );
}

export default App;
