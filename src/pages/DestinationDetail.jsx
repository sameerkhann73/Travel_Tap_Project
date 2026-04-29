import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Star, Heart, ArrowLeft, Clock, DollarSign, Mountain, Users, PlaneTakeoff, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import { getDestination } from "../services/destinationService";
import { listReviews, createReview } from "../services/reviewService";
import { savePlace, unsavePlace, isPlaceSaved } from "../services/savedPlaceService";
import useAuthStore from "../store/authStore";
import useUiStore from "../store/uiStore";
import StarRating from "../components/common/StarRating";
import Loader from "../components/common/Loader";
import { formatDate } from "../utils/formatters";

export default function DestinationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();
  const { addToast } = useUiStore();
  const [destination, setDestination] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [savedDocId, setSavedDocId] = useState(null);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [dest, revs] = await Promise.all([getDestination(id), listReviews(id)]);
        setDestination(dest);
        setReviews(revs.documents);
        if (isAuthenticated && user) {
          const doc = await isPlaceSaved(user.$id, id);
          if (doc) { setSaved(true); setSavedDocId(doc.$id); }
        }
      } catch (err) { console.error(err); }
      setLoading(false);
    };
    fetch();
  }, [id, isAuthenticated, user]);

  const handleSave = async () => {
    if (!isAuthenticated) { navigate("/login"); return; }
    try {
      if (saved && savedDocId) { await unsavePlace(savedDocId); setSaved(false); setSavedDocId(null); addToast({ type: "info", message: "Removed from saved places" }); }
      else { const doc = await savePlace(user.$id, id); setSaved(true); setSavedDocId(doc.$id); addToast({ type: "success", message: "Added to saved places! ❤️" }); }
    } catch (err) { console.error(err); }
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) { navigate("/login"); return; }
    setSubmitting(true);
    try {
      const review = await createReview({ userId: user.$id, destinationId: id, rating: reviewForm.rating, comment: reviewForm.comment });
      setReviews([review, ...reviews]);
      setReviewForm({ rating: 5, comment: "" });
      addToast({ type: "success", message: "Review submitted! ⭐" });
    } catch (err) { addToast({ type: "error", message: err?.message || "Failed to submit review" }); }
    setSubmitting(false);
  };

  if (loading) return <div className="min-h-screen pt-24"><Loader size="lg" text="Loading destination..." /></div>;
  if (!destination) return <div className="min-h-screen pt-24 text-center"><p className="text-navy-400 mt-20">Destination not found</p><Link to="/explore" className="btn-primary mt-4 inline-flex">Back to Explore</Link></div>;

  const image = destination.image || "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200";

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Image */}
      <div className="relative h-[50vh] sm:h-[60vh] overflow-hidden">
        <img src={image} alt={destination.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
        <div className="absolute top-6 left-6">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 px-4 py-2 bg-black/30 backdrop-blur-sm rounded-xl text-white text-sm hover:bg-black/50 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
        </div>
        <div className="absolute bottom-8 left-0 right-0 container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="badge-primary mb-3">{destination.category}</span>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl text-white mb-2">{destination.name}</h1>
            <div className="flex items-center gap-4 text-navy-200">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {destination.country}</span>
              <StarRating rating={destination.rating || 0} size="md" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 sm:p-8">
              <h2 className="font-heading font-semibold text-2xl text-white mb-4">About</h2>
              <p className="text-navy-300 leading-relaxed">{destination.description}</p>
              {destination.budget && (
                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="badge-accent"><DollarSign className="w-3 h-3" /> {destination.budget}</span>
                  {destination.category && <span className="badge-primary"><Mountain className="w-3 h-3" /> {destination.category}</span>}
                </div>
              )}
            </motion.div>

            {/* Reviews */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 sm:p-8">
              <h2 className="font-heading font-semibold text-2xl text-white mb-6">Reviews ({reviews.length})</h2>
              {isAuthenticated && (
                <form onSubmit={handleReview} className="mb-8 p-4 bg-white/5 rounded-xl border border-white/10">
                  <div className="flex items-center gap-4 mb-3">
                    <label className="text-sm text-navy-300">Rating:</label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button key={s} type="button" onClick={() => setReviewForm({ ...reviewForm, rating: s })}>
                          <Star className={`w-5 h-5 ${s <= reviewForm.rating ? "text-accent-400 fill-accent-400" : "text-navy-600"}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea value={reviewForm.comment} onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })} placeholder="Share your experience..." required className="input-field mb-3 min-h-[80px]" />
                  <button type="submit" disabled={submitting} className="btn-primary text-sm">{submitting ? "Submitting..." : "Submit Review"}</button>
                </form>
              )}
              {reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.map((r) => (
                    <div key={r.$id} className="p-4 bg-white/5 rounded-xl border border-white/5">
                      <div className="flex items-center justify-between mb-2">
                        <StarRating rating={r.rating} />
                        <span className="text-xs text-navy-500">{formatDate(r.$createdAt)}</span>
                      </div>
                      <p className="text-navy-300 text-sm">{r.comment}</p>
                    </div>
                  ))}
                </div>
              ) : <p className="text-navy-500 text-center py-6">No reviews yet. Be the first!</p>}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6 sticky top-24">
              <div className="space-y-3">
                <button onClick={handleSave} className={`w-full ${saved ? "btn-coral" : "btn-secondary"}`}>
                  <Heart className={`w-4 h-4 ${saved ? "fill-current" : ""}`} /> {saved ? "Saved" : "Save Place"}
                </button>
                <Link to={`/plan?destination=${id}`} className="btn-primary w-full">
                  <PlaneTakeoff className="w-4 h-4" /> Add to Trip
                </Link>
                <button onClick={() => { navigator.clipboard.writeText(window.location.href); addToast({ type: "success", message: "Link copied!" }); }} className="btn-ghost w-full">
                  <Share2 className="w-4 h-4" /> Share
                </button>
              </div>
              {(destination.latitude && destination.longitude) && (
                <div className="mt-6 p-4 bg-white/5 rounded-xl">
                  <h4 className="text-sm font-medium text-navy-300 mb-2">📍 Location</h4>
                  <p className="text-xs text-navy-400">{destination.latitude?.toFixed(4)}, {destination.longitude?.toFixed(4)}</p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
