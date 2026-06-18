import { useEffect } from 'react';
import { X, Star, Calendar, Globe, ExternalLink, Tv } from 'lucide-react';
import DOMPurify from 'dompurify';

export default function MovieDetailModal({ show, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!show) return null;

  const image = show.image?.original || show.image?.medium || null;
  const rating = show.rating?.average;
  const year = show.premiered ? show.premiered.split('-')[0] : 'N/A';
  const cleanSummary = show.summary ? DOMPurify.sanitize(show.summary) : '<p>Tidak ada deskripsi yang tersedia untuk saat ini.</p>';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} style={{top: 20, right: 20, background: 'rgba(255,255,255,0.1)', color: 'white', borderRadius: '50%', padding: 8}}>
          <X size={20} />
        </button>

        <div className="modal-body">
          <div className="modal-poster">
            {image ? <img src={image} alt={show.name} /> : <div style={{height: 400, background: 'var(--surface)'}} />}
          </div>

          <div className="modal-info-side">
            <div className="modal-meta" style={{marginBottom: 10, textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent)'}}>
              {show.type} • {show.language}
            </div>
            <h2 className="modal-title">{show.name}</h2>
            
            <div className="modal-meta" style={{display: 'flex', gap: 20, marginBottom: 30}}>
              <span style={{display: 'flex', alignItems: 'center', gap: 6, color: 'var(--star-color)', fontWeight: 700}}>
                <Star size={16} fill="currentColor" /> {rating || '—'}
              </span>
              <span style={{display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)'}}>
                <Calendar size={16} /> {year}
              </span>
              {show.network?.name && (
                <span style={{display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-secondary)'}}>
                  <Tv size={16} /> {show.network.name}
                </span>
              )}
            </div>

            <div className="modal-summary" style={{marginBottom: 40}} dangerouslySetInnerHTML={{ __html: cleanSummary }} />

            <div className="modal-genres" style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}>
              {show.genres?.map(g => (
                <span key={g} style={{padding: '6px 16px', background: 'var(--surface)', borderRadius: 100, fontSize: '0.8rem', border: '1px solid var(--glass-border)'}}>
                  {g}
                </span>
              ))}
            </div>

            {show.officialSite && (
              <a href={show.officialSite} target="_blank" rel="noopener noreferrer" 
                style={{display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 40, padding: '12px 24px', background: 'white', color: 'black', borderRadius: 100, fontWeight: 700, textDecoration: 'none'}}>
                Lihat Situs Resmi <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
