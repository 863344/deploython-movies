"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Bookmark, Check, Film, Play, Plus, Search, Star, X } from "lucide-react";
import { getSnapshot, getServerSnapshot, subscribe, parseWatchlist, saveWatchlist } from "./watchlist";
import MOVIES from "./movies.json";

const GENRES = ["All", ...new Set(MOVIES.map(movie => movie.genre))];
const trailerUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export default function MovieDiscovery() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeGenre, setActiveGenre] = useState("All");
  const [showWatchlist, setShowWatchlist] = useState(false);
  const [sort, setSort] = useState("curated");
  const [storageNotice, setStorageNotice] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const [failedImages, setFailedImages] = useState<number[]>([]);
  const saved = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const watchlist = parseWatchlist(saved).filter(id => MOVIES.some(movie => movie.id === id));
  const reducedMotion = useReducedMotion();

  function toggleWatchlist(id: number) {
    const current = parseWatchlist(getSnapshot()).filter(item => MOVIES.some(movie => movie.id === item));
    const removing = current.includes(id);
    const persisted = saveWatchlist(removing ? current.filter(item => item !== id) : [...current, id]);
    setStorageNotice(persisted ? "" : "Browser storage is unavailable. Your watchlist will last for this session only.");
    setAnnouncement(`${MOVIES.find(movie => movie.id === id)?.title} ${removing ? "removed from" : "added to"} your watchlist.`);
  }
  function browse(savedOnly: boolean) {
    setShowWatchlist(savedOnly);
    setSearchQuery("");
    setActiveGenre("All");
  }
  const filteredMovies = MOVIES.filter(movie =>
    movie.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) &&
    (activeGenre === "All" || movie.genre === activeGenre) &&
    (!showWatchlist || watchlist.includes(movie.id))
  ).sort((a, b) => sort === "rating" ? b.rating - a.rating : sort === "newest" ? b.year - a.year : a.id - b.id);

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
      <a href="#catalog" className="skip-link">Skip to movies</a>
      <div className="site-shell">
        <header className="site-header">
          <a className="brand" href="#" onClick={() => browse(false)} aria-label="Cinematic home"><Film size={22} strokeWidth={1.5} /><span>CINEMATIC<span className="brand-dot">.</span></span></a>
          <nav aria-label="Main navigation">
            <a className={!showWatchlist ? "nav-link active" : "nav-link"} href="#catalog" aria-current={!showWatchlist ? "page" : undefined} onClick={() => browse(false)}>Discover</a>
            <a className={showWatchlist ? "nav-link active" : "nav-link"} href="#catalog" aria-current={showWatchlist ? "page" : undefined} onClick={() => browse(true)}>My watchlist <span className="nav-count">{watchlist.length}</span></a>
          </nav>
          <div className="search-box"><Search size={17} aria-hidden="true" /><input type="search" aria-label="Search movie titles" placeholder="Find your next film" value={searchQuery} onChange={event => setSearchQuery(event.target.value)} />{searchQuery && <button aria-label="Clear search" onClick={() => setSearchQuery("")}><X size={16} /></button>}</div>
        </header>
        <main>
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-art" aria-hidden="true">{!failedImages.includes(0) && <Image src="https://image.tmdb.org/t/p/w1280/o869RihWTdTyBcEZBjz0izvEsVf.jpg" alt="" fill sizes="(max-width: 1400px) 100vw, 1400px" preload onError={() => setFailedImages(previous => [...previous, 0])} />}</div>
            <div className="hero-shade" />
            <div className="hero-content">
              <div className="eyebrow hero-label"><span className="spotlight-dot" /> THE SPOTLIGHT <span className="eyebrow-divider">/</span> 01</div>
              <h1 id="hero-title">DUNE<span>PART TWO</span></h1>
              <div className="hero-meta"><span className="rating"><Star size={14} fill="currentColor" /> {MOVIES[0].rating}</span><span>2024</span><span>Sci-Fi / Adventure</span><span className="age-rating">PG-13</span></div>
              <p className="hero-description">Some destinies are written in sand.<br />Follow Paul Atreides into a world of impossible choices, extraordinary power, and the fight for a future.</p>
              <div className="hero-actions">
                <a className="button primary" href={trailerUrl(MOVIES[0].trailer)} target="_blank" rel="noopener noreferrer" aria-label="Watch Dune: Part Two trailer on YouTube (opens a new tab)"><Play size={17} fill="currentColor" /> Watch trailer <ArrowUpRight size={15} /></a>
                <button className="button secondary" onClick={() => toggleWatchlist(1)} aria-pressed={watchlist.includes(1)}>{watchlist.includes(1) ? <Check size={18} /> : <Plus size={18} />}{watchlist.includes(1) ? "In your watchlist" : "Add to watchlist"}</button>
              </div><span className="trailer-caption">Trailers open on YouTube</span>
            </div>
            <div className="hero-footer"><a className="creator-signature" href="https://github.com/863344" target="_blank" rel="noopener noreferrer" aria-label="Cinematic, created by 863344 on GitHub"><Film size={13} /> CINEMATIC <span className="muted">/ BY 863344</span></a><a href="#catalog">Explore the collection <ArrowDown size={14} /></a></div>
          </section>
          <section className="catalog" id="catalog" aria-labelledby="catalog-title">
            <div className="catalog-heading"><div><p className="eyebrow">{showWatchlist ? "SAVED FOR A GOOD NIGHT" : "A LITTLE ESCAPE. A GREAT STORY."}</p><h2 id="catalog-title">{showWatchlist ? "Your next movie nights." : searchQuery.trim() ? "A story worth finding." : "Find your next favorite."}</h2></div><span className="collection-note"><span className="tiny-line" /> THE CURATED COLLECTION</span></div>
            <div className="catalog-controls"><div className="genre-filters" aria-label="Filter by genre">{GENRES.map(genre => <button key={genre} onClick={() => setActiveGenre(genre)} aria-pressed={genre === activeGenre} className={genre === activeGenre ? "genre active" : "genre"}>{genre === "All" ? "All films" : genre}</button>)}</div><label className="sort-label">Sort by <select aria-label="Sort movies" value={sort} onChange={event => setSort(event.target.value)}><option value="curated">Our picks</option><option value="rating">Top rated</option><option value="newest">Newest first</option></select></label></div>
            <div className="results-bar"><p role="status">{filteredMovies.length} {filteredMovies.length === 1 ? "film" : "films"}{searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : " to explore"}</p>{(searchQuery || activeGenre !== "All") && <button className="reset-filters" onClick={() => { setSearchQuery(""); setActiveGenre("All"); }}>Clear filters <X size={13} /></button>}</div>
            {storageNotice && <p className="storage-notice" role="status">{storageNotice}</p>}
            <div className="sr-only" role="status" aria-live="polite">{announcement}</div>
            <motion.div layout={!reducedMotion} className="movie-grid">
              <AnimatePresence initial={false} mode="popLayout">{filteredMovies.map(movie => <motion.article key={movie.id} layout={!reducedMotion} initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.97 }} className="movie-card">
                <div className="poster-wrap">
                  <a className="poster-link" href={trailerUrl(movie.trailer)} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${movie.title} trailer on YouTube (opens a new tab)`}>
                    {failedImages.includes(movie.id) ? <div className="poster-fallback"><Film size={32} /><span>{movie.title}</span><small>Poster unavailable</small></div> : <Image src={movie.image} alt={`${movie.title} movie poster`} fill sizes="(max-width: 540px) 45vw, (max-width: 900px) 30vw, (max-width: 1200px) 22vw, 16vw" onError={() => setFailedImages(previous => [...previous, movie.id])} />}
                    <span className="poster-overlay"><span className="poster-play"><Play size={24} fill="currentColor" /></span><span>Watch trailer on YouTube <ArrowUpRight size={14} /></span></span>
                  </a>
                  <button className={`save-button ${watchlist.includes(movie.id) ? "saved" : ""}`} onClick={() => toggleWatchlist(movie.id)} aria-pressed={watchlist.includes(movie.id)} aria-label={`${watchlist.includes(movie.id) ? "Remove" : "Add"} ${movie.title} ${watchlist.includes(movie.id) ? "from" : "to"} watchlist`} title={watchlist.includes(movie.id) ? "Remove from watchlist" : "Add to watchlist"}>{watchlist.includes(movie.id) ? <Check size={17} /> : <Plus size={17} />}</button>
                </div>
                <div className="movie-info"><h3>{movie.title}</h3><div className="movie-meta"><span>{movie.year} <span className="meta-dot">·</span> {movie.genre}</span><a className="rating" href={`https://www.imdb.com/title/${movie.imdbId}/`} target="_blank" rel="noopener noreferrer" aria-label={`${movie.title}: IMDb rating ${movie.rating.toFixed(1)} (opens a new tab)`}><Star size={12} fill="currentColor" /> {movie.rating.toFixed(1)}</a></div><a className="trailer-link" href={trailerUrl(movie.trailer)} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${movie.title} trailer on YouTube (opens a new tab)`}><Play size={12} /> Watch trailer <ArrowUpRight size={13} /></a></div>
              </motion.article>)}</AnimatePresence>
            </motion.div>
            {filteredMovies.length === 0 && <div className="empty-state"><Bookmark size={30} /><h3>{showWatchlist && watchlist.length === 0 ? "Your next great watch starts here." : "No films found this time."}</h3><p>{showWatchlist && watchlist.length === 0 ? "Tap the + on a poster to save a film for later." : "Try a different title or clear your genre filter."}</p><button className="button secondary" onClick={() => browse(false)}>Explore all films <ArrowUpRight size={16} /></button></div>}
          </section>
        </main>
        <footer className="site-footer"><div><a href="#" className="footer-brand">CINEMATIC<span className="brand-dot">.</span></a><p>For the love of a good story.</p><p className="copyright">© 2026 <a href="https://github.com/863344" target="_blank" rel="noopener noreferrer">863344</a> · Original site design &amp; code. All rights reserved.</p></div><div className="footer-details"><span>31 films. A world of cinema.</span><span>Ratings are a snapshot · <a href="https://www.imdb.com/chart/top/" target="_blank" rel="noopener noreferrer">Explore IMDb Top 250</a></span><span>Movie artwork belongs to its respective owners.</span><span>Posters via IMDb · Backdrop via TMDB · Trailers on YouTube</span></div></footer>
      </div>
    </MotionConfig>
  );
}
