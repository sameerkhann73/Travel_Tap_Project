import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Heart, Star, ArrowRight } from "lucide-react";
import { useState } from "react";
import useAuthStore from "../../store/authStore";
import { savePlace, unsavePlace, isPlaceSaved } from "../../services/savedPlaceService";
import { useEffect } from "react";

export default function DestinationCard({ destination, index = 0 }) {
  const { user, isAuthenticated } = useAuthStore();
  const [saved, setSaved] = useState(false);
  const [savedDocId, setSavedDocId] = useState(null);
  const [saving, setSaving] = useState(false);

  const image = destination.image || "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600";

  useEffect(() => {
    if (isAuthenticated && user) {
      isPlaceSaved(user.$id, destination.$id).then((doc) => {
        if (doc) {
          setSaved(true);
          setSavedDocId(doc.$id);
        }
      });
    }
  }, [isAuthenticated, user, destination.$id]);

  const handleSave = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated || saving) return;

    setSaving(true);
    try {
      if (saved && savedDocId) {
        await unsavePlace(savedDocId);
        setSaved(false);
        setSavedDocId(null);
      } else {
        const doc = await savePlace(user.$id, destination.$id);
        setSaved(true);
        setSavedDocId(doc.$id);
      }
    } catch (err) {
      console.error("Save error:", err);
    }
    setSaving(false);
  };

  const categoryColors = {
    mountain: "bg-blue-500/20 text-blue-300",
    beach: "bg-cyan-500/20 text-cyan-300",
    city: "bg-purple-500/20 text-purple-300",
    cultural: "bg-amber-500/20 text-amber-300",
    adventure: "bg-red-500/20 text-red-300",
    nature: "bg-green-500/20 text-green-300",
    historical: "bg-orange-500/20 text-orange-300",
    religious: "bg-yellow-500/20 text-yellow-300",
    entertainment: "bg-pink-500/20 text-pink-300",
    landmark: "bg-indigo-500/20 text-indigo-300",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link
        to={`/destination/${destination.$id}`}
        className="group block glass-card overflow-hidden card-lift"
      >
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <img
            src={image}
            alt={destination.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="image-overlay" />

          {/* Save Button */}
          {isAuthenticated && (
            <button
              onClick={handleSave}
              disabled={saving}
              className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 ${
                saved
                  ? "bg-coral-500 text-white shadow-lg shadow-coral-500/40"
                  : "bg-black/30 text-white hover:bg-coral-500 hover:shadow-lg hover:shadow-coral-500/40"
              }`}
            >
              <Heart
                className={`w-4 h-4 ${saved ? "fill-current" : ""}`}
              />
            </button>
          )}

          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span
              className={`badge text-xs ${
                categoryColors[destination.category] || "bg-primary-500/20 text-primary-300"
              }`}
            >
              {destination.category}
            </span>
          </div>

          {/* Rating */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/40 backdrop-blur-sm rounded-full px-2.5 py-1">
            <Star className="w-3.5 h-3.5 text-accent-400 fill-accent-400" />
            <span className="text-xs font-medium text-white">
              {destination.rating?.toFixed(1) || "N/A"}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-heading font-semibold text-white text-lg mb-1 group-hover:text-primary-400 transition-colors">
            {destination.name}
          </h3>
          <div className="flex items-center gap-1 text-navy-400 text-sm mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>{destination.country}</span>
          </div>
          <p className="text-navy-400 text-sm line-clamp-2 mb-4">
            {destination.description}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {destination.budget && (
                <span className="badge-primary text-xs">
                  {destination.budget}
                </span>
              )}
            </div>
            <span className="flex items-center gap-1 text-primary-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Explore
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
