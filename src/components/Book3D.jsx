import { useState } from 'react';

// Pure-CSS 3D book: cover face + spine + page edges + floor shadow.
// Books with a cover file render the real cover; books without one get a
// designed typographic cover in the same 3D frame (never a flat placeholder).
export default function Book3D({ book, large = false }) {
  const [failed, setFailed] = useState(false);
  const showCover = Boolean(book.cover) && !failed;
  const accent = book.accent || '#8C2F38';

  return (
    <div className={`book3d ${large ? 'book3d-large' : ''}`} aria-label={`${book.title} — 3D book`}>
      <div className="book3d-scene">
        <div className="book3d-inner">
          <div className="book3d-back" style={{ background: accent }} />
          <div className="book3d-spine" style={{ background: accent }}>
            <span>{book.title} · Tedrick Holmes</span>
          </div>
          <div className="book3d-pages" aria-hidden="true" />
          <div className="book3d-front">
            {showCover ? (
              <img
                src={book.cover}
                alt={`${book.title} cover`}
                onError={() => setFailed(true)}
                loading="lazy"
              />
            ) : (
              <div
                className="typo-cover"
                style={{ background: `linear-gradient(150deg, ${accent} 0%, #1A0F0D 130%)` }}
              >
                <span className="typo-cover-genre">{book.eyebrow}</span>
                <span className="typo-cover-rule" aria-hidden="true" />
                <span className="typo-cover-title">{book.title}</span>
                {book.subtitle && <span className="typo-cover-subtitle">{book.subtitle}</span>}
                <span className="typo-cover-author">Tedrick Holmes</span>
              </div>
            )}
            <span className="book3d-sheen" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="book3d-shadow" aria-hidden="true" />
    </div>
  );
}
