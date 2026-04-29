import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { PlaneTakeoff, Plus, Trash2, Calendar, MapPin, DollarSign, Users, GripVertical, Save } from "lucide-react";
import { createItinerary, listUserItineraries, updateItinerary, deleteItinerary } from "../services/itineraryService";
import { listDestinations } from "../services/destinationService";
import useAuthStore from "../store/authStore";
import useUiStore from "../store/uiStore";
import Loader from "../components/common/Loader";
import { formatDate } from "../utils/formatters";
import { TRIP_STATUS } from "../utils/constants";

export default function PlanTrip() {
  const { user } = useAuthStore();
  const { addToast } = useUiStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [trips, setTrips] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    tripName: "", destinationId: searchParams.get("destination") || "", startDate: "", endDate: "", budgetTotal: "", budgetCurrency: "INR", adults: 1, children: 0, isPublic: false,
  });

  useEffect(() => {
    if (user) {
      fetchTrips();
      fetchDestinations();
    }
  }, [user]);

  const fetchDestinations = async () => {
    try {
      const res = await listDestinations({ limit: 100 });
      setDestinations(res.documents);
    } catch (err) { console.error("Failed to load destinations", err); }
  };

  const fetchTrips = async () => {
    try {
      const result = await listUserItineraries(user.$id);
      setTrips(result.documents);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const trip = await createItinerary({
        ...form, userId: user.$id, status: "draft",
        budgetTotal: parseFloat(form.budgetTotal) || 0,
        adults: parseInt(form.adults) || 1,
        children: parseInt(form.children) || 0,
        days: [],
      });
      setTrips([trip, ...trips]);
      setShowForm(false);
      setForm({ tripName: "", destinationId: "", startDate: "", endDate: "", budgetTotal: "", budgetCurrency: "INR", adults: 1, children: 0, isPublic: false });
      addToast({ type: "success", message: "Trip created! 🎉" });
    } catch (err) { addToast({ type: "error", message: err?.message || "Failed to create trip" }); }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this trip?")) return;
    try {
      await deleteItinerary(id);
      setTrips(trips.filter((t) => t.$id !== id));
      addToast({ type: "info", message: "Trip deleted" });
    } catch (err) { addToast({ type: "error", message: "Failed to delete" }); }
  };

  if (loading) return <div className="min-h-screen pt-24"><Loader text="Loading trips..." /></div>;

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-heading font-bold text-4xl text-white mb-2">Plan Your <span className="gradient-text">Trip</span></h1>
            <p className="text-navy-400 text-lg">Create and manage your travel itineraries</p>
          </div>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            <Plus className="w-4 h-4" /> New Trip
          </button>
        </motion.div>

        {/* Create Form */}
        {showForm && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="glass-card p-6 sm:p-8 mb-8">
            <h2 className="font-heading font-semibold text-xl text-white mb-6">Create New Trip</h2>
            <form onSubmit={handleCreate} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-navy-300 mb-2">Trip Name *</label>
                  <input type="text" value={form.tripName} onChange={(e) => setForm({ ...form, tripName: e.target.value })} placeholder="e.g. Manali Adventure" required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-300 mb-2">Destination</label>
                  <select 
                    value={form.destinationId} 
                    onChange={(e) => setForm({ ...form, destinationId: e.target.value })} 
                    className="input-field"
                  >
                    <option value="">Select a destination (Optional)</option>
                    {destinations.map(d => (
                      <option key={d.$id} value={d.$id}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-300 mb-2">Start Date *</label>
                  <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-300 mb-2">End Date *</label>
                  <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} required className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-300 mb-2">Budget</label>
                  <div className="flex gap-2">
                    <input type="number" value={form.budgetTotal} onChange={(e) => setForm({ ...form, budgetTotal: e.target.value })} placeholder="0" className="input-field flex-1" />
                    <select value={form.budgetCurrency} onChange={(e) => setForm({ ...form, budgetCurrency: e.target.value })} className="input-field w-24">
                      <option value="INR">INR</option>
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-300 mb-2">Travelers</label>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <input type="number" min="1" value={form.adults} onChange={(e) => setForm({ ...form, adults: e.target.value })} className="input-field" placeholder="Adults" />
                    </div>
                    <div className="flex-1">
                      <input type="number" min="0" value={form.children} onChange={(e) => setForm({ ...form, children: e.target.value })} className="input-field" placeholder="Children" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="isPublic" checked={form.isPublic} onChange={(e) => setForm({ ...form, isPublic: e.target.checked })} className="w-4 h-4 rounded border-white/20 bg-white/5 text-primary-500 focus:ring-primary-500" />
                <label htmlFor="isPublic" className="text-sm text-navy-300">Make this trip public</label>
              </div>
              <div className="flex gap-3">
                <button type="submit" disabled={saving} className="btn-primary">{saving ? "Creating..." : <><Save className="w-4 h-4" /> Create Trip</>}</button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-ghost">Cancel</button>
              </div>
            </form>
          </motion.div>
        )}

        {/* Trips List */}
        {trips.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trips.map((trip, i) => {
              const status = TRIP_STATUS[trip.status] || TRIP_STATUS.draft;
              const dest = destinations.find(d => d.$id === trip.destinationId);
              const destName = dest ? dest.name : "";
              return (
                <motion.div key={trip.$id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card-hover p-6 cursor-pointer group" onClick={() => navigate(`/trip/${trip.$id}`)}>
                  <div className="flex items-start justify-between mb-3">
                    <span className={`badge text-xs ${status.color} text-white`}>{status.label}</span>
                    <button onClick={(e) => { e.stopPropagation(); handleDelete(trip.$id); }} className="opacity-0 group-hover:opacity-100 text-navy-500 hover:text-coral-400 transition-all"><Trash2 className="w-4 h-4" /></button>
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-white mb-2">{trip.tripName}</h3>
                  {destName && (
                    <div className="flex items-center gap-2 text-sm text-primary-300 mb-3">
                      <MapPin className="w-4 h-4" />
                      {destName}
                    </div>
                  )}
                  <div className="space-y-1.5 text-sm text-navy-400">
                    {trip.startDate && <div className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5" /> {formatDate(trip.startDate)} — {formatDate(trip.endDate)}</div>}
                    {trip.adults && <div className="flex items-center gap-2"><Users className="w-3.5 h-3.5" /> {trip.adults} adults{trip.children > 0 ? `, ${trip.children} children` : ""}</div>}
                    {trip.budgetTotal > 0 && <div className="flex items-center gap-2"><DollarSign className="w-3.5 h-3.5" /> {trip.budgetTotal} {trip.budgetCurrency}</div>}
                  </div>
                  <div className="mt-4 text-xs text-navy-500">{trip.days?.length || 0} days planned</div>
                </motion.div>
              );
            })}
          </div>
        ) : !showForm && (
          <div className="glass-card p-16 text-center">
            <PlaneTakeoff className="w-16 h-16 text-navy-600 mx-auto mb-4" />
            <h3 className="font-heading text-xl text-white mb-2">No Trips Yet</h3>
            <p className="text-navy-400 mb-6">Start planning your next adventure!</p>
            <button onClick={() => setShowForm(true)} className="btn-primary"><Plus className="w-4 h-4" /> Create Your First Trip</button>
          </div>
        )}
      </div>
    </div>
  );
}
