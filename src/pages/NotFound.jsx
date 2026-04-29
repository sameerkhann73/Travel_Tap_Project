import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Compass, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="fixed inset-0 bg-hero-gradient -z-10" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <div className="text-8xl font-heading font-extrabold gradient-text mb-4">404</div>
        <h1 className="font-heading font-bold text-3xl text-white mb-4">Page Not Found</h1>
        <p className="text-navy-400 text-lg mb-8 max-w-md mx-auto">Looks like you've wandered off the map. Let's get you back on track.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/" className="btn-primary"><Home className="w-4 h-4" /> Back Home</Link>
          <Link to="/explore" className="btn-secondary"><Compass className="w-4 h-4" /> Explore</Link>
        </div>
      </motion.div>
    </div>
  );
}
