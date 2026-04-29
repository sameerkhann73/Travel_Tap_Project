import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, User, UserPlus, Compass, Eye, EyeOff } from "lucide-react";
import useAuthStore from "../store/authStore";
import useUiStore from "../store/uiStore";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signup } = useAuthStore();
  const { addToast } = useUiStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (password.length < 8) { setError("Password must be at least 8 characters"); return; }
    setLoading(true);
    try {
      await signup(email, password, name);
      addToast({ type: "success", message: "Account created! Welcome! 🎉" });
      navigate("/");
    } catch (err) {
      setError(err?.message || "Signup failed. Try again.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24">
      <div className="fixed inset-0 bg-hero-gradient -z-10" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-glow">
              <Compass className="w-6 h-6 text-white" />
            </div>
            <span className="font-heading font-bold text-2xl text-white">Travel<span className="text-primary-400">Tap</span></span>
          </Link>
          <h1 className="font-heading font-bold text-3xl text-white mb-2">Create Account</h1>
          <p className="text-navy-400">Start your travel journey today</p>
        </div>
        <div className="glass-card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && <div className="px-4 py-3 rounded-xl bg-coral-500/10 border border-coral-500/20 text-coral-300 text-sm">{error}</div>}
            <div>
              <label htmlFor="signup-name" className="block text-sm font-medium text-navy-300 mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-500" />
                <input id="signup-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Sameer Khan" required className="input-field pl-11" />
              </div>
            </div>
            <div>
              <label htmlFor="signup-email" className="block text-sm font-medium text-navy-300 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-500" />
                <input id="signup-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required className="input-field pl-11" />
              </div>
            </div>
            <div>
              <label htmlFor="signup-password" className="block text-sm font-medium text-navy-300 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-500" />
                <input id="signup-password" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 8 characters" required className="input-field pl-11 pr-11" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-navy-500 hover:text-navy-300">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5">
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><UserPlus className="w-4 h-4" /> Create Account</>}
            </button>
          </form>
        </div>
        <p className="text-center text-navy-400 text-sm mt-6">Already have an account? <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium">Sign in</Link></p>
      </motion.div>
    </div>
  );
}
