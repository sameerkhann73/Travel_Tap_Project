import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X, Grid3X3, List, Compass } from "lucide-react";
import { listDestinations } from "../services/destinationService";
import DestinationCard from "../components/explore/DestinationCard";
import { SkeletonCard } from "../components/common/Loader";
import { CATEGORIES, BUDGET_OPTIONS } from "../utils/constants";

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const budget = searchParams.get("budget") || "";
  const sortBy = searchParams.get("sort") || "newest";

  const [searchInput, setSearchInput] = useState(search);

  const fetchDestinations = useCallback(async () => {
    setLoading(true);
    try {
      const result = await listDestinations({ category, budget, search, sortBy, limit: 24 });
      setDestinations(result.documents);
      setTotal(result.total);
    } catch (err) {
      console.error("Fetch error:", err);
    }
    setLoading(false);
  }, [category, budget, search, sortBy]);

  useEffect(() => { fetchDestinations(); }, [fetchDestinations]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams);
      if (searchInput) params.set("search", searchInput);
      else params.delete("search");
      setSearchParams(params);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const setFilter = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearchParams({});
    setSearchInput("");
  };

  const hasFilters = category || budget || search;

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-custom">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-heading font-bold text-4xl text-white mb-2">Explore <span className="gradient-text">Destinations</span></h1>
          <p className="text-navy-400 text-lg">Discover {total} amazing places around the world</p>
        </motion.div>

        {/* Search + Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400" />
            <input type="text" placeholder="Search destinations..." value={searchInput} onChange={(e) => setSearchInput(e.target.value)} className="input-field pl-12 py-3.5" id="explore-search" />
          </div>
          <button onClick={() => setShowFilters(!showFilters)} className={`btn-secondary ${showFilters ? "border-primary-500/50 text-primary-400" : ""}`}>
            <SlidersHorizontal className="w-4 h-4" /> Filters {hasFilters && <span className="w-2 h-2 rounded-full bg-primary-400" />}
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="glass-card p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-semibold text-white">Filters</h3>
              {hasFilters && <button onClick={clearFilters} className="text-sm text-coral-400 hover:text-coral-300 flex items-center gap-1"><X className="w-3 h-3" /> Clear All</button>}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-navy-300 mb-2">Category</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button key={cat.value} onClick={() => setFilter("category", category === cat.value ? "" : cat.value)} className={`badge text-xs transition-all ${category === cat.value ? "bg-primary-500/30 text-primary-300 border border-primary-500/40" : "bg-white/5 text-navy-400 border border-white/10 hover:bg-white/10"}`}>
                      {cat.emoji} {cat.label}
                    </button>
                  ))}
                </div>
              </div>
              {/* Budget */}
              <div>
                <label className="block text-sm font-medium text-navy-300 mb-2">Budget</label>
                <div className="flex flex-wrap gap-2">
                  {BUDGET_OPTIONS.map((b) => (
                    <button key={b.value} onClick={() => setFilter("budget", budget === b.value ? "" : b.value)} className={`badge text-xs transition-all ${budget === b.value ? "bg-accent-500/30 text-accent-300 border border-accent-500/40" : "bg-white/5 text-navy-400 border border-white/10 hover:bg-white/10"}`}>
                      {b.icon} {b.label}
                    </button>
                  ))}
                </div>
              </div>
              {/* Sort */}
              <div>
                <label className="block text-sm font-medium text-navy-300 mb-2">Sort By</label>
                <select value={sortBy} onChange={(e) => setFilter("sort", e.target.value)} className="input-field py-2 text-sm">
                  <option value="newest">Newest</option>
                  <option value="rating">Top Rated</option>
                  <option value="name">Name (A-Z)</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : destinations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {destinations.map((dest, i) => <DestinationCard key={dest.$id} destination={dest} index={i} />)}
          </div>
        ) : (
          <div className="glass-card p-16 text-center">
            <Compass className="w-16 h-16 text-navy-600 mx-auto mb-4" />
            <h3 className="font-heading text-xl text-white mb-2">No Destinations Found</h3>
            <p className="text-navy-400 mb-6">{hasFilters ? "Try adjusting your filters or search query." : "Destinations will appear once added to the database."}</p>
            {hasFilters && <button onClick={clearFilters} className="btn-primary">Clear Filters</button>}
          </div>
        )}
      </div>
    </div>
  );
}
