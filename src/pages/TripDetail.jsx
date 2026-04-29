import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Users, DollarSign, Plus, Trash2, Save, Clock, MapPin, GripVertical } from "lucide-react";
import { getItinerary, updateItinerary } from "../services/itineraryService";
import useAuthStore from "../store/authStore";
import useUiStore from "../store/uiStore";
import Loader from "../components/common/Loader";
import { formatDate } from "../utils/formatters";
import { TRIP_STATUS } from "../utils/constants";

export default function TripDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { addToast } = useUiStore();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newActivity, setNewActivity] = useState({ title: "", time: "", notes: "" });
  const [activeDay, setActiveDay] = useState(0);

  useEffect(() => { fetchTrip(); }, [id]);

  const fetchTrip = async () => {
    try {
      const data = await getItinerary(id);
      setTrip(data);
      // Generate days if empty
      if (data.startDate && data.endDate && (!data.days || data.days.length === 0)) {
        const start = new Date(data.startDate);
        const end = new Date(data.endDate);
        const dayCount = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
        const days = Array.from({ length: dayCount }, (_, i) => ({
          day: i + 1,
          date: new Date(start.getTime() + i * 86400000).toISOString().split("T")[0],
          activities: [],
        }));
        data.days = days;
        setTrip({ ...data });
      }
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const saveTrip = async (updatedDays) => {
    setSaving(true);
    try {
      await updateItinerary(id, { days: updatedDays });
      addToast({ type: "success", message: "Trip saved!" });
    } catch (err) { addToast({ type: "error", message: "Failed to save" }); }
    setSaving(false);
  };

  const addActivity = (dayIndex) => {
    if (!newActivity.title.trim()) return;
    const updated = [...trip.days];
    updated[dayIndex].activities.push({ ...newActivity, id: Date.now().toString() });
    setTrip({ ...trip, days: updated });
    setNewActivity({ title: "", time: "", notes: "" });
    saveTrip(updated);
  };

  const removeActivity = (dayIndex, actIndex) => {
    const updated = [...trip.days];
    updated[dayIndex].activities.splice(actIndex, 1);
    setTrip({ ...trip, days: updated });
    saveTrip(updated);
  };

  if (loading) return <div className="min-h-screen pt-24"><Loader text="Loading trip..." /></div>;
  if (!trip) return <div className="min-h-screen pt-24 text-center"><p className="text-navy-400 mt-20">Trip not found</p></div>;

  const status = TRIP_STATUS[trip.status] || TRIP_STATUS.draft;

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container-custom">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <button onClick={() => navigate("/plan")} className="btn-ghost text-sm mb-4"><ArrowLeft className="w-4 h-4" /> Back to Trips</button>
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="font-heading font-bold text-3xl text-white">{trip.tripName}</h1>
                <span className={`badge text-xs ${status.color} text-white`}>{status.label}</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-navy-400">
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {formatDate(trip.startDate)} — {formatDate(trip.endDate)}</span>
                <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {trip.adults} adults</span>
                {trip.budgetTotal > 0 && <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" /> {trip.budgetTotal} {trip.budgetCurrency}</span>}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Day Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {trip.days?.map((day, i) => (
            <button key={i} onClick={() => setActiveDay(i)} className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeDay === i ? "bg-primary-500/20 text-primary-300 border border-primary-500/30" : "bg-white/5 text-navy-400 border border-white/10 hover:bg-white/10"}`}>
              Day {day.day}
              <span className="ml-1 text-xs opacity-60">({day.activities?.length || 0})</span>
            </button>
          ))}
        </div>

        {/* Active Day Content */}
        {trip.days && trip.days[activeDay] && (
          <motion.div key={activeDay} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-heading font-semibold text-xl text-white">Day {trip.days[activeDay].day}</h2>
                <p className="text-navy-400 text-sm">{formatDate(trip.days[activeDay].date)}</p>
              </div>
            </div>

            {/* Activities */}
            <div className="space-y-3 mb-6">
              {trip.days[activeDay].activities?.length > 0 ? (
                trip.days[activeDay].activities.map((act, ai) => (
                  <div key={ai} className="flex items-start gap-3 p-4 bg-white/5 rounded-xl border border-white/5 group">
                    <div className="mt-1 text-navy-600 cursor-grab"><GripVertical className="w-4 h-4" /></div>
                    <div className="flex-1">
                      <h4 className="text-white font-medium">{act.title}</h4>
                      {act.time && <p className="text-navy-400 text-sm flex items-center gap-1 mt-1"><Clock className="w-3 h-3" /> {act.time}</p>}
                      {act.notes && <p className="text-navy-500 text-sm mt-1">{act.notes}</p>}
                    </div>
                    <button onClick={() => removeActivity(activeDay, ai)} className="opacity-0 group-hover:opacity-100 text-navy-500 hover:text-coral-400 transition-all"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))
              ) : (
                <p className="text-navy-500 text-center py-4">No activities planned for this day</p>
              )}
            </div>

            {/* Add Activity */}
            <div className="p-4 bg-white/5 rounded-xl border border-dashed border-white/10">
              <h4 className="text-sm font-medium text-navy-300 mb-3">Add Activity</h4>
              <div className="flex flex-col sm:flex-row gap-2">
                <input type="text" value={newActivity.title} onChange={(e) => setNewActivity({ ...newActivity, title: e.target.value })} placeholder="Activity name" className="input-field text-sm flex-1" />
                <input type="time" value={newActivity.time} onChange={(e) => setNewActivity({ ...newActivity, time: e.target.value })} className="input-field text-sm w-32" />
                <button onClick={() => addActivity(activeDay)} className="btn-primary text-sm"><Plus className="w-4 h-4" /> Add</button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
