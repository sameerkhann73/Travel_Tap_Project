import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Search,
  MapPin,
  Compass,
  Globe,
  Users,
  Star,
  ArrowRight,
  ChevronRight,
  Sparkles,
  Mountain,
  Palmtree,
  Building2,
  Castle,
  Tent,
  TreePine,
} from "lucide-react";
import { listDestinations } from "../services/destinationService";
import DestinationCard from "../components/explore/DestinationCard";
import { SkeletonCard } from "../components/common/Loader";
import { CATEGORIES } from "../utils/constants";

const categoryIcons = {
  mountain: Mountain,
  beach: Palmtree,
  city: Building2,
  historical: Castle,
  adventure: Tent,
  nature: TreePine,
  cultural: Sparkles,
};

const stats = [
  { label: "Destinations", value: 500, suffix: "+", icon: MapPin },
  { label: "Countries", value: 50, suffix: "+", icon: Globe },
  { label: "Happy Travelers", value: 10, suffix: "K+", icon: Users },
  { label: "Avg. Rating", value: 4.8, suffix: "★", icon: Star },
];

function AnimatedCounter({ value, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current * 10) / 10);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {Number.isInteger(value) ? Math.floor(count) : count.toFixed(1)}
      {suffix}
    </span>
  );
}

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const result = await listDestinations({ limit: 6, sortBy: "rating" });
        setFeatured(result.documents);
      } catch (err) {
        console.error("Failed to fetch destinations:", err);
      }
      setLoading(false);
    };
    fetchFeatured();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-pulse-slow delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl" />
        </div>

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="container-custom relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-sm font-medium mb-8"
            >
              <Sparkles className="w-4 h-4" />
              Your Next Adventure Awaits
            </motion.div>

            {/* Title */}
            <h1 className="font-heading font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight">
              Discover the{" "}
              <span className="gradient-text">World's</span>
              <br />
              Most Beautiful Places
            </h1>

            <p className="text-navy-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Plan your dream trip, explore breathtaking destinations, and create
              memories that last a lifetime — all in one tap.
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleSearch}
              className="max-w-2xl mx-auto relative"
            >
              <div className="relative group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400 group-focus-within:text-primary-400 transition-colors" />
                <input
                  type="text"
                  placeholder="Search destinations, countries, experiences..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-search"
                  id="hero-search"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary py-2.5 px-5 text-sm"
                >
                  <Search className="w-4 h-4" />
                  <span className="hidden sm:inline">Search</span>
                </button>
              </div>
            </form>

            {/* Quick categories */}
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <Link
                  key={cat.value}
                  to={`/explore?category=${cat.value}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-navy-300 text-xs hover:bg-primary-500/20 hover:text-primary-300 hover:border-primary-500/30 transition-all duration-200"
                >
                  <span>{cat.emoji}</span>
                  {cat.label}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
            <div className="w-1 h-2 rounded-full bg-white/50" />
          </div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="relative -mt-8 z-10">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 sm:p-8"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center"
                  >
                    <Icon className="w-6 h-6 text-primary-400 mx-auto mb-2" />
                    <div className="font-heading font-bold text-2xl sm:text-3xl text-white mb-1">
                      <AnimatedCounter
                        value={stat.value}
                        suffix={stat.suffix}
                      />
                    </div>
                    <p className="text-navy-400 text-sm">{stat.label}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-4">
              Explore by{" "}
              <span className="gradient-text">Category</span>
            </h2>
            <p className="text-navy-400 text-lg max-w-xl mx-auto">
              Find the perfect destination that matches your travel style
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.slice(0, 6).map((cat, i) => {
              const Icon = categoryIcons[cat.value] || Compass;
              return (
                <motion.div
                  key={cat.value}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={`/explore?category=${cat.value}`}
                    className="group block glass-card-hover p-6 text-center"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/10 flex items-center justify-center mx-auto mb-3 group-hover:from-primary-500/30 group-hover:to-accent-500/20 transition-all duration-300">
                      <Icon className="w-7 h-7 text-primary-400 group-hover:text-primary-300 transition-colors" />
                    </div>
                    <p className="text-sm font-medium text-navy-200 group-hover:text-white transition-colors">
                      {cat.label}
                    </p>
                    <p className="text-2xl mt-1">{cat.emoji}</p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="section-padding bg-navy-900/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-4">
                Featured{" "}
                <span className="gradient-text">Destinations</span>
              </h2>
              <p className="text-navy-400 text-lg max-w-xl">
                Handpicked places that travelers love the most
              </p>
            </div>
            <Link
              to="/explore"
              className="hidden sm:flex items-center gap-1 text-primary-400 hover:text-primary-300 text-sm font-medium transition-colors"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : featured.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((dest, i) => (
                <DestinationCard key={dest.$id} destination={dest} index={i} />
              ))}
            </div>
          ) : (
            <div className="glass-card p-12 text-center">
              <Compass className="w-16 h-16 text-navy-600 mx-auto mb-4" />
              <h3 className="font-heading text-xl text-white mb-2">
                No Destinations Yet
              </h3>
              <p className="text-navy-400 mb-6">
                Destinations will appear here once added to the database.
              </p>
              <Link to="/explore" className="btn-primary">
                Explore Now
              </Link>
            </div>
          )}

          <div className="sm:hidden text-center mt-8">
            <Link
              to="/explore"
              className="btn-secondary text-sm inline-flex"
            >
              View All Destinations
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative glass-card overflow-hidden"
          >
            {/* BG effects */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-600/20 via-transparent to-accent-600/20" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-500/10 rounded-full blur-3xl" />

            <div className="relative p-8 sm:p-12 lg:p-16 text-center">
              <motion.div
                initial={{ scale: 0.95 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
              >
                <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
                  Ready to Plan Your{" "}
                  <span className="gradient-text">Dream Trip</span>?
                </h2>
                <p className="text-navy-300 text-lg max-w-2xl mx-auto mb-8">
                  Create custom itineraries, save your favorite spots, and
                  discover hidden gems around the world.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link to="/plan" className="btn-primary text-base px-8 py-4">
                    <Compass className="w-5 h-5" />
                    Start Planning
                  </Link>
                  <Link
                    to="/explore"
                    className="btn-secondary text-base px-8 py-4"
                  >
                    Browse Destinations
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
