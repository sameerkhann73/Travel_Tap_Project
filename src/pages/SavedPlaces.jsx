import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Compass, Trash2 } from "lucide-react";
import { listSavedPlaces, unsavePlace } from "../services/savedPlaceService";
import { getDestination } from "../services/destinationService";
import useAuthStore from "../store/authStore";
import useUiStore from "../store/uiStore";
import Loader from "../components/common/Loader";
import DestinationCard from "../components/explore/DestinationCard";

export default function SavedPlaces() {
  const { user } = useAuthStore();
  const { addToast } = useUiStore();
  const [savedItems, setSavedItems] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchSaved();
  }, [user]);

  const fetchSaved = async () => {
    try {
      const result = await listSavedPlaces(user.$id);
      setSavedItems(result.documents);
      // Fetch actual destination data for each
      const dests = await Promise.all(
        result.documents.map(async (s) => {
          try {
            const dest = await getDestination(s.destinationId);
            return { ...dest, _savedDocId: s.$id };
          } catch { return null; }
        })
      );
      setDestinations(dests.filter(Boolean));
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  if (loading) return <div className="min-h-screen pt-24"><Loader text="Loading saved places..." /></div>;

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-heading font-bold text-4xl text-white mb-2">Saved <span className="gradient-text-coral">Places</span></h1>
          <p className="text-navy-400 text-lg">{destinations.length} destinations saved</p>
        </motion.div>

        {destinations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {destinations.map((dest, i) => (
              <DestinationCard key={dest.$id} destination={dest} index={i} />
            ))}
          </div>
        ) : (
          <div className="glass-card p-16 text-center">
            <Heart className="w-16 h-16 text-navy-600 mx-auto mb-4" />
            <h3 className="font-heading text-xl text-white mb-2">No Saved Places</h3>
            <p className="text-navy-400 mb-6">Explore destinations and save the ones you love!</p>
            <Link to="/explore" className="btn-primary"><Compass className="w-4 h-4" /> Explore Destinations</Link>
          </div>
        )}
      </div>
    </div>
  );
}
