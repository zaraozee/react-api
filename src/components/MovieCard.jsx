import { Star } from 'lucide-react';

export default function MovieCard({ show, onClick, index }) {
  const image = show.image?.medium || show.image?.original || null;
  const rating = show.rating?.average;
  const year = show.premiered ? show.premiered.split('-')[0] : '';
  const genres = show.genres?.slice(0, 1) || [];

  return (
    <div
      className="movie-card"
      onClick={() => onClick(show)}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="movie-card-poster">
        {image ? (
          <img src={image} alt={show.name} loading="lazy" />
        ) : (
          <div className="no-poster" style={{height: '100%', background: 'var(--surface)', display:'flex', alignItems:'center', justifyContent:'center', color: 'var(--text-muted)'}}>
            <span>No Poster</span>
          </div>
        )}
      </div>
      <div className="movie-card-info">
        <h3 className="movie-card-title">{show.name}</h3>
        <div className="movie-card-meta">
          <span className="movie-card-rating">
            <Star size={12} fill="currentColor" /> {rating || '—'}
          </span>
          {year && <span className="movie-card-year">{year}</span>}
          {genres.length > 0 && <span className="genre-tag">• {genres[0]}</span>}
        </div>
      </div>
    </div>
  );
}
