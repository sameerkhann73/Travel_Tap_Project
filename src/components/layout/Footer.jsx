import { Link } from "react-router-dom";
import { Compass, Globe2, Bird, Camera, Heart } from "lucide-react";

const footerLinks = {
  Explore: [
    { label: "Destinations", path: "/explore" },
    { label: "Plan a Trip", path: "/plan" },
    { label: "Travel Guides", path: "/explore" },
    { label: "Map View", path: "/map" },
  ],
  Company: [
    { label: "About Us", path: "/" },
    { label: "Contact", path: "/" },
    { label: "Careers", path: "/" },
    { label: "Blog", path: "/" },
  ],
  Support: [
    { label: "Help Center", path: "/" },
    { label: "Privacy Policy", path: "/" },
    { label: "Terms of Service", path: "/" },
    { label: "FAQ", path: "/" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-white/5">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-xl text-white">
                Travel<span className="text-primary-400">Tap</span>
              </span>
            </Link>
            <p className="text-navy-400 text-sm leading-relaxed max-w-sm mb-6">
              Discover breathtaking destinations, plan your perfect trip, and
              create unforgettable memories. Your next adventure is just a tap
              away.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-navy-400 hover:text-primary-400 hover:border-primary-500/30 transition-all duration-200"
              >
                <Bird className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-navy-400 hover:text-primary-400 hover:border-primary-500/30 transition-all duration-200"
              >
                <Camera className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-navy-400 hover:text-primary-400 hover:border-primary-500/30 transition-all duration-200"
              >
                <Globe2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-heading font-semibold text-white mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-navy-400 hover:text-primary-400 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="divider mt-12 mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-navy-500">
            © {new Date().getFullYear()} TravelTap. All rights reserved.
          </p>
          <p className="text-sm text-navy-500 flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-coral-500 fill-coral-500" /> by Sameer
          </p>
        </div>
      </div>
    </footer>
  );
}
