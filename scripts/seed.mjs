/**
 * TravelTap — Appwrite Database Seed Script
 * 
 * Usage: node scripts/seed.mjs
 * 
 * This creates the database, collections, and populates sample destinations.
 * Make sure to set APPWRITE_API_KEY env variable for server-side access,
 * or run via the Appwrite console.
 * 
 * NOTE: If you want to run this script, you'll need to:
 * 1. Create an API key in Appwrite Console → Settings → API Keys
 * 2. Run: APPWRITE_API_KEY=your_key node scripts/seed.mjs
 */

// Since this is a guide/reference, here's what you need to set up in Appwrite Console:

const DATABASE_ID = "travel_tap";

const COLLECTIONS = {
  destinations: {
    name: "destinations",
    attributes: [
      { key: "name", type: "string", size: 100, required: true },
      { key: "country", type: "string", size: 100, required: true },
      { key: "category", type: "string", size: 30, required: true },
      { key: "description", type: "string", size: 5000, required: true },
      { key: "budget", type: "string", size: 20, required: false },
      { key: "rating", type: "float", required: false, default: 0 },
      { key: "latitude", type: "float", required: false },
      { key: "longitude", type: "float", required: false },
      { key: "image", type: "string", size: 500, required: false },
      { key: "isFeatured", type: "boolean", required: false, default: false },
    ],
    indexes: [
      { key: "idx_name", type: "fulltext", attributes: ["name"] },
      { key: "idx_category", type: "key", attributes: ["category"] },
      { key: "idx_budget", type: "key", attributes: ["budget"] },
      { key: "idx_rating", type: "key", attributes: ["rating"] },
      { key: "idx_featured", type: "key", attributes: ["isFeatured"] },
    ],
  },
  itineraries: {
    name: "itineraries",
    attributes: [
      { key: "tripName", type: "string", size: 200, required: true },
      { key: "userId", type: "string", size: 36, required: true },
      { key: "destinationId", type: "string", size: 36, required: false },
      { key: "startDate", type: "string", size: 30, required: true },
      { key: "endDate", type: "string", size: 30, required: true },
      { key: "days", type: "string", size: 100000, required: false },
      { key: "budgetTotal", type: "float", required: false, default: 0 },
      { key: "budgetCurrency", type: "string", size: 5, required: false },
      { key: "adults", type: "integer", required: false, default: 1 },
      { key: "children", type: "integer", required: false, default: 0 },
      { key: "isPublic", type: "boolean", required: false, default: false },
      { key: "status", type: "string", size: 15, required: false },
    ],
    indexes: [
      { key: "idx_userId", type: "key", attributes: ["userId"] },
      { key: "idx_public", type: "key", attributes: ["isPublic"] },
      { key: "idx_status", type: "key", attributes: ["status"] },
    ],
  },
  saved_places: {
    name: "saved_places",
    attributes: [
      { key: "userId", type: "string", size: 36, required: true },
      { key: "destinationId", type: "string", size: 36, required: true },
    ],
    indexes: [
      { key: "idx_userId", type: "key", attributes: ["userId"] },
      { key: "idx_destId", type: "key", attributes: ["destinationId"] },
    ],
  },
  reviews: {
    name: "reviews",
    attributes: [
      { key: "userId", type: "string", size: 36, required: true },
      { key: "destinationId", type: "string", size: 36, required: true },
      { key: "rating", type: "integer", required: true },
      { key: "comment", type: "string", size: 2000, required: true },
    ],
    indexes: [
      { key: "idx_destId", type: "key", attributes: ["destinationId"] },
      { key: "idx_userId", type: "key", attributes: ["userId"] },
    ],
  },
};

// ========================================
// SAMPLE DESTINATIONS DATA
// ========================================
const SAMPLE_DESTINATIONS = [
  {
    name: "Manali",
    country: "India",
    category: "mountain",
    description: "Nestled in the Himalayas, Manali is a breathtaking hill station known for its snow-capped mountains, lush green valleys, and adventure activities. Perfect for trekking, paragliding, and experiencing the magical beauty of Himachal Pradesh. The Rohtang Pass, Solang Valley, and Old Manali are must-visit spots.",
    budget: "medium",
    rating: 4.6,
    latitude: 32.2396,
    longitude: 77.1887,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800",
    isFeatured: true,
  },
  {
    name: "Goa",
    country: "India",
    category: "beach",
    description: "India's beach paradise, Goa offers golden sands, vibrant nightlife, Portuguese architecture, and incredible seafood. From the lively beaches of North Goa to the serene shores of South Goa, there's something for everyone. Don't miss the stunning sunsets at Palolem Beach.",
    budget: "medium",
    rating: 4.5,
    latitude: 15.2993,
    longitude: 74.124,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800",
    isFeatured: true,
  },
  {
    name: "Jaipur",
    country: "India",
    category: "historical",
    description: "The Pink City of Jaipur is a royal blend of history, culture, and architecture. Explore the magnificent Amber Fort, Hawa Mahal, and City Palace. The vibrant bazaars, delicious Rajasthani cuisine, and warm hospitality make it a truly unforgettable destination.",
    budget: "budget",
    rating: 4.7,
    latitude: 26.9124,
    longitude: 75.7873,
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800",
    isFeatured: true,
  },
  {
    name: "Bali",
    country: "Indonesia",
    category: "beach",
    description: "Bali is a tropical paradise known for its terraced rice paddies, ancient temples, and world-class surfing. From the cultural heart of Ubud to the beach clubs of Seminyak, Bali offers a perfect blend of relaxation and adventure. Visit the iconic Tanah Lot temple at sunset.",
    budget: "medium",
    rating: 4.8,
    latitude: -8.3405,
    longitude: 115.092,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    isFeatured: true,
  },
  {
    name: "Paris",
    country: "France",
    category: "city",
    description: "The City of Lights captivates with its iconic Eiffel Tower, world-class museums like the Louvre, and charming cafés. Stroll along the Seine, explore Montmartre, and indulge in exquisite French cuisine. Paris is romance, art, and history rolled into one magnificent city.",
    budget: "luxury",
    rating: 4.9,
    latitude: 48.8566,
    longitude: 2.3522,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    isFeatured: true,
  },
  {
    name: "Rishikesh",
    country: "India",
    category: "adventure",
    description: "The Yoga Capital of the World, Rishikesh sits on the banks of the holy Ganges. Famous for white-water rafting, bungee jumping, and spiritual retreats. The evening Ganga Aarti at Triveni Ghat is a mesmerizing experience. Perfect for adventure seekers and spiritual travelers alike.",
    budget: "budget",
    rating: 4.4,
    latitude: 30.0869,
    longitude: 78.2676,
    image: "https://images.unsplash.com/photo-1600250395023-5ced27bbd5e2?w=800",
    isFeatured: true,
  },
  {
    name: "Kyoto",
    country: "Japan",
    category: "cultural",
    description: "Ancient capital of Japan, Kyoto is home to over 2,000 temples and shrines. The Fushimi Inari shrine with its thousands of vermillion torii gates, the serene Arashiyama Bamboo Grove, and traditional geisha district of Gion make it a cultural treasure.",
    budget: "luxury",
    rating: 4.8,
    latitude: 35.0116,
    longitude: 135.7681,
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
    isFeatured: false,
  },
  {
    name: "Udaipur",
    country: "India",
    category: "historical",
    description: "Known as the City of Lakes, Udaipur is one of India's most romantic cities. The stunning Lake Pichola, majestic City Palace, and charming old town streets create a fairytale-like atmosphere. Often called the Venice of the East.",
    budget: "medium",
    rating: 4.6,
    latitude: 24.5854,
    longitude: 73.7125,
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800",
    isFeatured: false,
  },
  {
    name: "Santorini",
    country: "Greece",
    category: "beach",
    description: "Famous for its white-washed buildings with blue domes overlooking the Aegean Sea, Santorini is a dream destination. Watch the most beautiful sunset in the world from Oia, explore volcanic beaches, and savor incredible Mediterranean cuisine.",
    budget: "luxury",
    rating: 4.9,
    latitude: 36.3932,
    longitude: 25.4615,
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800",
    isFeatured: false,
  },
  {
    name: "Varanasi",
    country: "India",
    category: "religious",
    description: "One of the oldest continuously inhabited cities in the world, Varanasi is the spiritual heart of India. The ghats along the Ganges, the mesmerizing evening aarti, and the narrow winding lanes create an unforgettable spiritual experience.",
    budget: "budget",
    rating: 4.3,
    latitude: 25.3176,
    longitude: 82.9739,
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800",
    isFeatured: false,
  },
  {
    name: "Leh Ladakh",
    country: "India",
    category: "adventure",
    description: "A land of high passes and dramatic landscapes, Leh Ladakh offers some of the most breathtaking scenery on Earth. The pristine Pangong Lake, ancient monasteries, and thrilling road trips make it a bucket-list destination for adventure lovers.",
    budget: "medium",
    rating: 4.8,
    latitude: 34.1526,
    longitude: 77.5771,
    image: "https://images.unsplash.com/photo-1626015365107-81bda40e14e6?w=800",
    isFeatured: false,
  },
  {
    name: "Maldives",
    country: "Maldives",
    category: "beach",
    description: "A tropical paradise of crystal-clear waters and overwater villas, the Maldives is the ultimate luxury beach destination. Snorkel with manta rays, relax on pristine white-sand beaches, and witness stunning bioluminescent shores at night.",
    budget: "luxury",
    rating: 4.9,
    latitude: 3.2028,
    longitude: 73.2207,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800",
    isFeatured: false,
  },
];

console.log("=== TravelTap Seed Data ===");
console.log("");
console.log("To set up your Appwrite database, follow these steps in the Appwrite Console:");
console.log("");
console.log("1. Go to: https://fra.cloud.appwrite.io/console");
console.log("2. Select your project (69e7c10a003560f03fa9)");
console.log("3. Go to Databases → Create Database → ID: 'travel_tap', Name: 'Travel Tap'");
console.log("");

Object.entries(COLLECTIONS).forEach(([key, col]) => {
  console.log(`4. Create Collection: '${col.name}'`);
  console.log("   Attributes:");
  col.attributes.forEach((attr) => {
    console.log(`     - ${attr.key} (${attr.type}, size: ${attr.size || "N/A"}, required: ${attr.required})`);
  });
  console.log("   Indexes:");
  col.indexes.forEach((idx) => {
    console.log(`     - ${idx.key} (${idx.type}) on [${idx.attributes.join(", ")}]`);
  });
  console.log("");
});

console.log("5. Set Permissions for each collection:");
console.log("   - destinations: Read = Any, Create/Update/Delete = Users (with label 'admin')");
console.log("   - itineraries: Read/Create/Update/Delete = Users");
console.log("   - saved_places: Read/Create/Update/Delete = Users");
console.log("   - reviews: Read = Any, Create/Update/Delete = Users");
console.log("");
console.log("6. Sample Destination Documents to add:");
console.log(JSON.stringify(SAMPLE_DESTINATIONS, null, 2));
