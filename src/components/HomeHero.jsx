import { useEffect, useRef, useState } from "react";
import Book3D from "./Book3D";

// Hero shelf: every written book, equal weight. Three 3D books are visible at
// a time and the shelf auto-rotates through the full collection; dots let a
// visitor jump. No single book is featured.
function HeroShelf({ books }) {
  const [start, setStart] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || books.length <= 3) return undefined;
    const id = window.setInterval(() => {
      setStart((current) => (current + 1) % books.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [paused, books.length]);

  const visible = [0, 1, 2].map((offset) => books[(start + offset) % books.length]);

  return (
    <div
      className="hero-shelf"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-book-glow" aria-hidden="true" />
      <div className="hero-shelf-row">
        {visible.map((book, i) => (
          <a
            key={book.slug}
            href={`#/books/${book.slug}`}
            className={`hero-shelf-book position-${i}`}
            aria-label={`${book.title} — ${book.status}`}
          >
            <Book3D book={book} large={i === 1} />
            <span className="hero-shelf-caption">
              <strong>{book.title}</strong>
              <small>{book.status}</small>
            </span>
          </a>
        ))}
      </div>
      <div className="hero-shelf-dots" role="tablist" aria-label="Rotate the book shelf">
        {books.map((book, i) => (
          <button
            key={book.slug}
            type="button"
            role="tab"
            aria-selected={i === start}
            aria-label={`Show shelf starting at ${book.title}`}
            className={i === start ? "active" : ""}
            onClick={() => setStart(i)}
          />
        ))}
      </div>
    </div>
  );
}

export default function HomeHero({ books }) {
  const heroRef = useRef(null);
  const publishedCount = books.filter((book) => book.status === "Published").length;
  const upcomingCount = books.filter((book) => book.status === "Coming Soon").length;

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero) {
      return undefined;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      return undefined;
    }

    function handleMouseMove(event) {
      const rect = hero.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      hero.style.setProperty("--hero-x", x.toFixed(3));
      hero.style.setProperty("--hero-y", y.toFixed(3));
    }

    function resetPosition() {
      hero.style.setProperty("--hero-x", "0");
      hero.style.setProperty("--hero-y", "0");
    }

    hero.addEventListener("mousemove", handleMouseMove);
    hero.addEventListener("mouseleave", resetPosition);

    return () => {
      hero.removeEventListener("mousemove", handleMouseMove);
      hero.removeEventListener("mouseleave", resetPosition);
    };
  }, []);

  function scrollToBooks() {
    document.getElementById("featured-work")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <section
      ref={heroRef}
      className="hero cinematic-hero"
      aria-labelledby="home-hero-title"
    >
      <div className="hero-stars" aria-hidden="true" />
      <div className="hero-fog" aria-hidden="true" />
      <div className="hero-gradient" aria-hidden="true" />

      <div className="container hero-grid hero-grid-shelf">
        <div className="hero-copy cinematic-copy">
          <span className="eyebrow">
            Houston • Army Veteran • Educator • Storyteller
          </span>

          <h1 id="home-hero-title">
            Stories Built
            <br />
            From Memory.
          </h1>

          <p>
            Every neighborhood leaves fingerprints. Every family carries
            history. Every generation inherits something. {publishedCount + upcomingCount} books written —
            {publishedCount} published, {upcomingCount} complete and on their way.
          </p>

          <div className="button-row">
            <a href="#/books" className="button primary">
              Browse the Whole Shelf →
            </a>

            <a href="#/about" className="button secondary">
              Meet Tedrick
            </a>
          </div>
        </div>

        <HeroShelf books={books} />
      </div>

      <button
        className="scroll-indicator"
        type="button"
        onClick={scrollToBooks}
        aria-label="Scroll to the books"
      >
        <span />
        Scroll
      </button>
    </section>
  );
}
