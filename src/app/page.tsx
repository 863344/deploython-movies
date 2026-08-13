"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Plus, Check, Star, Search } from "lucide-react";

const MOVIES = [
  { id: 1, title: "Dune: Part Two", year: 2024, rating: 8.8, genre: "Sci-Fi", desc: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge.", image: "https://images.unsplash.com/photo-1618519764620-7403abdbdf9c?q=80&w=800&auto=format&fit=crop", trailer: "https://www.youtube.com/watch?v=Way9Dexny3w" },
  { id: 2, title: "Oppenheimer", year: 2023, rating: 8.4, genre: "Drama", desc: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.", image: "https://images.unsplash.com/photo-1454789548928-9efd52dc4031?q=80&w=800&auto=format&fit=crop", trailer: "https://www.youtube.com/watch?v=uYPbbksJxIg" },
  { id: 3, title: "Spider-Man: Across the Spider-Verse", year: 2023, rating: 8.7, genre: "Action", desc: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People.", image: "https://images.unsplash.com/photo-1608889825103-eb5ed706fc64?q=80&w=800&auto=format&fit=crop", trailer: "https://www.youtube.com/watch?v=shW9i6k8cB0" },
  { id: 4, title: "Interstellar", year: 2014, rating: 8.6, genre: "Sci-Fi", desc: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", image: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?q=80&w=800&auto=format&fit=crop", trailer: "https://www.youtube.com/watch?v=zSWdZVtXT7E" },
  { id: 5, title: "The Dark Knight", year: 2008, rating: 9.0, genre: "Action", desc: "When the menace known as the Joker wreaks havoc, Batman must accept one of the greatest psychological tests.", image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?q=80&w=800&auto=format&fit=crop", trailer: "https://www.youtube.com/watch?v=EXeTwQWrcwY" },
  { id: 6, title: "Inception", year: 2010, rating: 8.8, genre: "Sci-Fi", desc: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task.", image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop", trailer: "https://www.youtube.com/watch?v=YoHD9XEInc0" },
];

const GENRES = ["All", "Sci-Fi", "Action", "Drama"];
const HERO_MOVIE = MOVIES[0];

export default function MovieDiscovery() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeGenre, setActiveGenre] = useState("All");
  const [watchlist, setWatchlist] = useState<number[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem("movie_watchlist");
    if (saved) setWatchlist(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (isMounted) localStorage.setItem("movie_watchlist", JSON.stringify(watchlist));
  }, [watchlist, isMounted]);

  const toggleWatchlist = (id: number) => {
    setWatchlist(prev => prev.includes(id) ? prev.filter(mId => mId !== id) : [...prev, id]);
  };

  const filteredMovies = MOVIES.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = activeGenre === "All" || movie.genre === activeGenre;
    return matchesSearch && matchesGenre;
  });

  if (!isMounted) return null;

  return (
    <div className="min-h-screen bg-zinc-950 pb-24">
      {/* Hero Section */}
      <div className="relative h-[80vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent z-10" />
        <img src={HERO_MOVIE.image} alt="Hero" className="absolute inset-0 w-full h-full object-cover scale-105" />
        
        <div className="absolute bottom-1/4 left-0 z-20 px-8 md:px-16 w-full max-w-4xl flex flex-col gap-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black tracking-tighter text-white drop-shadow-2xl"
          >
            {HERO_MOVIE.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-zinc-300 max-w-2xl text-shadow"
          >
            {HERO_MOVIE.desc}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="flex gap-4 pt-4"
          >
            <a 
              href={HERO_MOVIE.trailer} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-md font-bold hover:bg-zinc-200 transition-colors"
            >
              <Play fill="currentColor" size={20} /> Watch Trailer
            </a>
            <button 
              onClick={() => toggleWatchlist(HERO_MOVIE.id)}
              className="flex items-center gap-2 bg-zinc-500/40 text-white px-8 py-3 rounded-md font-bold hover:bg-zinc-500/60 backdrop-blur-md transition-colors border border-white/10"
            >
              {watchlist.includes(HERO_MOVIE.id) ? <Check size={20} /> : <Plus size={20} />} 
              Watchlist
            </button>
          </motion.div>
        </div>
      </div>

      {/* Discovery Controls */}
      <div className="px-8 md:px-16 py-8 flex flex-col md:flex-row gap-6 justify-between items-center relative z-20 -mt-12 bg-zinc-950/80 backdrop-blur-xl border-y border-white/5">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
          {GENRES.map(genre => (
            <button
              key={genre}
              onClick={() => setActiveGenre(genre)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                activeGenre === genre ? "bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]" : "bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input
            type="text"
            placeholder="Search titles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 text-white text-sm rounded-full pl-10 pr-4 py-2.5 focus:outline-none focus:border-red-500 transition-colors"
          />
        </div>
      </div>

      {/* Grid Architecture */}
      <div className="px-8 md:px-16 pt-12">
        <h2 className="text-2xl font-semibold text-white mb-6 tracking-tight">
          {searchQuery ? "Search Results" : `${activeGenre} Movies`}
        </h2>
        
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          <AnimatePresence>
            {filteredMovies.map((movie) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                key={movie.id}
                className="group relative aspect-[2/3] bg-zinc-900 rounded-xl overflow-hidden cursor-pointer"
              >
                <img src={movie.image} alt={movie.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <h3 className="font-bold text-white leading-tight mb-1">{movie.title}</h3>
                  <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300 mb-3">
                    <span className="text-red-500 flex items-center gap-1"><Star size={12} fill="currentColor"/> {movie.rating}</span>
                    <span>•</span>
                    <span>{movie.year}</span>
                    <span>•</span>
                    <span>{movie.genre}</span>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleWatchlist(movie.id); }}
                    className={`w-full py-2 rounded flex items-center justify-center gap-2 text-sm font-bold transition-colors ${
                      watchlist.includes(movie.id) ? "bg-white/20 text-white hover:bg-white/30" : "bg-red-600 text-white hover:bg-red-700"
                    }`}
                  >
                    {watchlist.includes(movie.id) ? <Check size={16} /> : <Plus size={16} />}
                    {watchlist.includes(movie.id) ? "In Watchlist" : "Add to Watchlist"}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}