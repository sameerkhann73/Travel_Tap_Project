// Appwrite Database & Collection IDs
export const DATABASE_ID = "travel_tap";

export const COLLECTIONS = {
  DESTINATIONS: "destinations",
  ITINERARIES: "itineraries",
  SAVED_PLACES: "saved_places",
  REVIEWS: "reviews",
};

// Destination Categories
export const CATEGORIES = [
  { value: "mountain", label: "Mountains", emoji: "🏔️" },
  { value: "beach", label: "Beaches", emoji: "🏖️" },
  { value: "city", label: "Cities", emoji: "🏙️" },
  { value: "cultural", label: "Cultural", emoji: "🏛️" },
  { value: "adventure", label: "Adventure", emoji: "🧗" },
  { value: "nature", label: "Nature", emoji: "🌿" },
  { value: "historical", label: "Historical", emoji: "🏰" },
  { value: "religious", label: "Religious", emoji: "🕌" },
  { value: "entertainment", label: "Entertainment", emoji: "🎭" },
  { value: "landmark", label: "Landmarks", emoji: "🗽" },
];

// Budget levels
export const BUDGET_OPTIONS = [
  { value: "budget", label: "Budget", icon: "💰" },
  { value: "medium", label: "Medium", icon: "💰💰" },
  { value: "luxury", label: "Luxury", icon: "💰💰💰" },
];

// Difficulty levels
export const DIFFICULTY_OPTIONS = [
  { value: "easy", label: "Easy", color: "text-green-400" },
  { value: "moderate", label: "Moderate", color: "text-yellow-400" },
  { value: "challenging", label: "Challenging", color: "text-red-400" },
];

// Trip status
export const TRIP_STATUS = {
  draft: { label: "Draft", color: "bg-navy-600" },
  planned: { label: "Planned", color: "bg-primary-600" },
  active: { label: "Active", color: "bg-accent-600" },
  completed: { label: "Completed", color: "bg-green-600" },
  cancelled: { label: "Cancelled", color: "bg-red-600" },
};

// Mapbox
export const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || "";

// Default map center (India)
export const DEFAULT_MAP_CENTER = {
  lat: 20.5937,
  lng: 78.9629,
  zoom: 4,
};
