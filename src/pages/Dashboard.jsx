import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { User, MapPin, PlaneTakeoff, Heart, Star, Calendar, LogOut, Settings } from "lucide-react";
import { listUserItineraries } from "../services/itineraryService";
import { listSavedPlaces } from "../services/savedPlaceService";
import { listUserReviews } from "../services/reviewService";
import useAuthStore from "../store/authStore";
import Loader from "../components/common/Loader";
import { formatDate } from "../utils/formatters";
import { TRIP_STATUS } from "../utils/constants";

export default function Dashboard() {
  const { user, logout } = useAuthStore();
  const [trips, setTrips] = useState([]);
  const [savedCount, setSavedCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const [tripsRes, savedRes, reviewsRes] = await Promise.all([
        listUserItineraries(user.$id),
        listSavedPlaces(user.$id),
        listUserReviews(user.$id),
      ]);
      setTrips(tripsRes.documents);
      setSavedCount(savedRes.total);
      setReviewCount(reviewsRes.total);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  if (loading) return <div className="min-h-screen pt-24"><Loader text="Loading dashboard..." /></div>;

  const stats = [
    { label: "Trips", value: trips.length, icon: PlaneTakeoff, color: "from-primary-500 to-primary-600" },
    { label: "Saved", value: savedCount, icon: Heart, color: "from-coral-500 to-coral-600" },
    { label: "Reviews", value: reviewCount, icon: Star, color: "from-accent-500 to-accent-600" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-custom">
        {/* Profile Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 sm:p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-3xl font-bold shadow-glow">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div className="flex-1">
              <h1 className="font-heading font-bold text-2xl text-white mb-1">{user?.name}</h1>
              <p className="text-navy-400">{user?.email}</p>
              <p className="text-navy-500 text-sm mt-1">Member since {formatDate(user?.$createdAt)}</p>
            </div>
            <div className="flex gap-2">
              <Link to="/saved" className="btn-ghost text-sm"><Heart className="w-4 h-4" /> Saved</Link>
              <button onClick={logout} className="btn-ghost text-sm text-coral-400 hover:text-coral-300"><LogOut className="w-4 h-4" /> Logout</button>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-6 text-center">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="font-heading font-bold text-3xl text-white mb-1">{stat.value}</div>
                <p className="text-navy-400 text-sm">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Recent Trips */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-semibold text-xl text-white">My Trips</h2>
            <Link to="/plan" className="text-primary-400 hover:text-primary-300 text-sm font-medium">View All →</Link>
          </div>
          {trips.length > 0 ? (
            <div className="space-y-3">
              {trips.slice(0, 5).map((trip) => {
                const status = TRIP_STATUS[trip.status] || TRIP_STATUS.draft;
                return (
                  <Link key={trip.$id} to={`/trip/${trip.$id}`} className="glass-card-hover p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                      <PlaneTakeoff className="w-5 h-5 text-primary-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-medium truncate">{trip.tripName}</h3>
                      <p className="text-navy-400 text-sm">{formatDate(trip.startDate)} — {formatDate(trip.endDate)}</p>
                    </div>
                    <span className={`badge text-xs ${status.color} text-white`}>{status.label}</span>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="glass-card p-8 text-center">
              <p className="text-navy-400 mb-4">No trips planned yet</p>
              <Link to="/plan" className="btn-primary text-sm"><PlaneTakeoff className="w-4 h-4" /> Plan Your First Trip</Link>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
