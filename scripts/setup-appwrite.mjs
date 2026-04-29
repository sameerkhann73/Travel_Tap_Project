import { Client, Databases, ID, Permission, Role } from "node-appwrite";
import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.APPWRITE_API_KEY;
if (!API_KEY) {
  console.error("❌ Error: APPWRITE_API_KEY is not set in .env file");
  console.log("Please create an API key in Appwrite Console -> Overview -> Integrate with your server -> API Keys");
  process.exit(1);
}

const client = new Client()
  .setEndpoint("https://fra.cloud.appwrite.io/v1")
  .setProject("69e7c10a003560f03fa9")
  .setKey(API_KEY);

const databases = new Databases(client);
const DATABASE_ID = "travel_tap";

// 15 Famous Destinations Demo Data
const DESTINATIONS = [
  {
    name: "Kyoto",
    country: "Japan",
    category: "cultural",
    description: "Ancient capital of Japan known for classical Buddhist temples, gardens, imperial palaces, Shinto shrines and traditional wooden houses. It's famous for geisha traditions and beautiful cherry blossoms.",
    budget: "luxury",
    rating: 4.9,
    latitude: 35.0116,
    longitude: 135.7681,
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800",
    isFeatured: true,
  },
  {
    name: "Santorini",
    country: "Greece",
    category: "beach",
    description: "A breathtaking island in the Aegean Sea famous for its white-washed, cubiform houses clinging to cliffs above an underwater caldera. Features spectacular sunsets and pristine beaches.",
    budget: "luxury",
    rating: 4.8,
    latitude: 36.3932,
    longitude: 25.4615,
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800",
    isFeatured: true,
  },
  {
    name: "Machu Picchu",
    country: "Peru",
    category: "historical",
    description: "An Incan citadel set high in the Andes Mountains in Peru, above the Urubamba River valley. Built in the 15th century and later abandoned, it's renowned for its sophisticated dry-stone walls.",
    budget: "medium",
    rating: 4.9,
    latitude: -13.1631,
    longitude: -72.5450,
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800",
    isFeatured: true,
  },
  {
    name: "Banff National Park",
    country: "Canada",
    category: "nature",
    description: "Canada's oldest national park encompasses beautiful mountainous terrain, with numerous glaciers and ice fields, dense coniferous forest, and stunning alpine landscapes like Lake Louise.",
    budget: "medium",
    rating: 4.8,
    latitude: 51.4968,
    longitude: -115.9281,
    image: "https://images.unsplash.com/photo-1533318087102-b3eb366bc007?w=800",
    isFeatured: true,
  },
  {
    name: "Paris",
    country: "France",
    category: "city",
    description: "France's capital, is a major European city and a global center for art, fashion, gastronomy and culture. Its 19th-century cityscape is crisscrossed by wide boulevards and the River Seine.",
    budget: "luxury",
    rating: 4.7,
    latitude: 48.8566,
    longitude: 2.3522,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    isFeatured: false,
  },
  {
    name: "Swiss Alps",
    country: "Switzerland",
    category: "mountain",
    description: "Spectacular mountain range known for skiing, hiking, and picturesque villages like Zermatt. Home to the iconic Matterhorn peak and incredible alpine trains.",
    budget: "luxury",
    rating: 4.9,
    latitude: 46.5600,
    longitude: 8.5600,
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800",
    isFeatured: true,
  },
  {
    name: "Bali",
    country: "Indonesia",
    category: "beach",
    description: "An Indonesian island known for its forested volcanic mountains, iconic rice paddies, beaches and coral reefs. The island is home to religious sites such as cliffside Uluwatu Temple.",
    budget: "budget",
    rating: 4.6,
    latitude: -8.3405,
    longitude: 115.0920,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
    isFeatured: false,
  },
  {
    name: "Marrakech",
    country: "Morocco",
    category: "cultural",
    description: "A former imperial city in western Morocco, is a major economic center and home to mosques, palaces and gardens. The medina is a densely packed, walled medieval city.",
    budget: "medium",
    rating: 4.5,
    latitude: 31.6295,
    longitude: -7.9811,
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800",
    isFeatured: false,
  },
  {
    name: "Queenstown",
    country: "New Zealand",
    category: "adventure",
    description: "The adventure capital of the world, sitting on the shores of the South Island's Lake Wakatipu, set against the dramatic Southern Alps. Famous for bungee jumping and jet-boating.",
    budget: "medium",
    rating: 4.8,
    latitude: -45.0312,
    longitude: 168.6626,
    image: "https://images.unsplash.com/photo-1589802778401-49666063bb36?w=800",
    isFeatured: false,
  },
  {
    name: "Rome",
    country: "Italy",
    category: "historical",
    description: "Italy's capital, a sprawling, cosmopolitan city with nearly 3,000 years of globally influential art, architecture and culture on display. Ancient ruins such as the Forum and the Colosseum evoke the power of the former Roman Empire.",
    budget: "medium",
    rating: 4.7,
    latitude: 41.9028,
    longitude: 12.4964,
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800",
    isFeatured: true,
  },
  {
    name: "Maldives",
    country: "Maldives",
    category: "beach",
    description: "A tropical nation in the Indian Ocean composed of 26 ring-shaped atolls, which are made up of more than 1,000 coral islands. Known for its beaches, blue lagoons and extensive reefs.",
    budget: "luxury",
    rating: 4.9,
    latitude: 3.2028,
    longitude: 73.2207,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800",
    isFeatured: false,
  },
  {
    name: "Dubai",
    country: "UAE",
    category: "city",
    description: "A city and emirate in the United Arab Emirates known for luxury shopping, ultramodern architecture and a lively nightlife scene. Burj Khalifa dominates the skyscraper-filled skyline.",
    budget: "luxury",
    rating: 4.5,
    latitude: 25.2048,
    longitude: 55.2708,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
    isFeatured: false,
  },
  {
    name: "Cape Town",
    country: "South Africa",
    category: "nature",
    description: "A port city on South Africa's southwest coast, on a peninsula beneath the imposing Table Mountain. Slowly rotating cable cars climb to the mountain's flat top, from which there are sweeping views.",
    budget: "medium",
    rating: 4.7,
    latitude: -33.9249,
    longitude: 18.4241,
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800",
    isFeatured: false,
  },
  {
    name: "Petra",
    country: "Jordan",
    category: "historical",
    description: "A famous archaeological site in Jordan's southwestern desert. Dating to around 300 B.C., it was the capital of the Nabatean Kingdom. Known as the Rose City due to the color of the stone.",
    budget: "medium",
    rating: 4.8,
    latitude: 30.3285,
    longitude: 35.4444,
    image: "https://images.unsplash.com/photo-1579532536935-619928decd08?w=800",
    isFeatured: false,
  },
  {
    name: "Yellowstone",
    country: "USA",
    category: "nature",
    description: "A nearly 3,500-sq.-mile wilderness recreation area atop a volcanic hot spot. Mostly in Wyoming, it features dramatic canyons, alpine rivers, lush forests, hot springs and gushing geysers.",
    budget: "budget",
    rating: 4.7,
    latitude: 44.4280,
    longitude: -110.5885,
    image: "https://images.unsplash.com/photo-1533088267258-29241b3d0cd1?w=800",
    isFeatured: false,
  }
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function setup() {
  console.log("🚀 Starting Appwrite Setup...");

  // 1. Create Database
  try {
    await databases.create(DATABASE_ID, "Travel Tap");
    console.log("✅ Database created");
  } catch (e) {
    if (e.code === 409) console.log("ℹ️ Database already exists");
    else throw e;
  }

  const collections = [
    {
      id: "destinations",
      name: "destinations",
      permissions: [
        Permission.read(Role.any()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ],
      attributes: [
        { method: "createStringAttribute", args: ["name", 100, true] },
        { method: "createStringAttribute", args: ["country", 100, true] },
        { method: "createStringAttribute", args: ["category", 30, true] },
        { method: "createStringAttribute", args: ["description", 5000, true] },
        { method: "createStringAttribute", args: ["budget", 20, false] },
        { method: "createFloatAttribute", args: ["rating", false, 0, 5, 0] },
        { method: "createFloatAttribute", args: ["latitude", false] },
        { method: "createFloatAttribute", args: ["longitude", false] },
        { method: "createStringAttribute", args: ["image", 1000, false] },
        { method: "createBooleanAttribute", args: ["isFeatured", false, false] },
      ],
      indexes: [
        { method: "createIndex", args: ["idx_name", "fulltext", ["name"]] },
        { method: "createIndex", args: ["idx_category", "key", ["category"]] },
        { method: "createIndex", args: ["idx_budget", "key", ["budget"]] },
        { method: "createIndex", args: ["idx_rating", "key", ["rating"]] },
      ],
    },
    {
      id: "itineraries",
      name: "itineraries",
      permissions: [
        Permission.read(Role.users()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ],
      attributes: [
        { method: "createStringAttribute", args: ["tripName", 200, true] },
        { method: "createStringAttribute", args: ["userId", 36, true] },
        { method: "createStringAttribute", args: ["destinationId", 36, false] },
        { method: "createStringAttribute", args: ["startDate", 30, true] },
        { method: "createStringAttribute", args: ["endDate", 30, true] },
        { method: "createStringAttribute", args: ["days", 100000, false] },
        { method: "createFloatAttribute", args: ["budgetTotal", false, 0, 10000000, 0] },
        { method: "createStringAttribute", args: ["budgetCurrency", 5, false, "INR"] },
        { method: "createIntegerAttribute", args: ["adults", false, 1, 100, 1] },
        { method: "createIntegerAttribute", args: ["children", false, 0, 100, 0] },
        { method: "createBooleanAttribute", args: ["isPublic", false, false] },
        { method: "createStringAttribute", args: ["status", 15, false] },
      ],
      indexes: [
        { method: "createIndex", args: ["idx_userId", "key", ["userId"]] },
      ],
    },
    {
      id: "saved_places",
      name: "saved_places",
      permissions: [
        Permission.read(Role.users()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ],
      attributes: [
        { method: "createStringAttribute", args: ["userId", 36, true] },
        { method: "createStringAttribute", args: ["destinationId", 36, true] },
      ],
      indexes: [
        { method: "createIndex", args: ["idx_userId", "key", ["userId"]] },
        { method: "createIndex", args: ["idx_destId", "key", ["destinationId"]] },
      ],
    },
    {
      id: "reviews",
      name: "reviews",
      permissions: [
        Permission.read(Role.any()),
        Permission.create(Role.users()),
        Permission.update(Role.users()),
        Permission.delete(Role.users()),
      ],
      attributes: [
        { method: "createStringAttribute", args: ["userId", 36, true] },
        { method: "createStringAttribute", args: ["destinationId", 36, true] },
        { method: "createIntegerAttribute", args: ["rating", true, 1, 5] },
        { method: "createStringAttribute", args: ["comment", 2000, true] },
      ],
      indexes: [
        { method: "createIndex", args: ["idx_destId", "key", ["destinationId"]] },
      ],
    },
  ];

  for (const col of collections) {
    try {
      await databases.createCollection(DATABASE_ID, col.id, col.name, col.permissions);
      console.log(`✅ Collection created: ${col.id}`);
    } catch (e) {
      if (e.code === 409) console.log(`ℹ️ Collection exists: ${col.id}`);
      else throw e;
    }

    console.log(`⏳ Creating attributes for ${col.id}...`);
    for (const attr of col.attributes) {
      try {
        await databases[attr.method](DATABASE_ID, col.id, ...attr.args);
      } catch (e) {
        if (e.code !== 409) console.log(`⚠️ Attribute error on ${attr.args[0]}:`, e.message);
      }
    }

    console.log("⏳ Waiting for attributes to be available (Appwrite requires a moment)...");
    await sleep(5000);

    console.log(`⏳ Creating indexes for ${col.id}...`);
    for (const idx of col.indexes) {
      try {
        await databases[idx.method](DATABASE_ID, col.id, ...idx.args);
      } catch (e) {
        if (e.code !== 409) console.log(`⚠️ Index error on ${idx.args[0]}:`, e.message);
      }
    }
  }

  // Check if destinations exist before seeding
  const existingDests = await databases.listDocuments(DATABASE_ID, "destinations");
  if (existingDests.total === 0) {
    console.log("🌍 Seeding 15 destinations...");
    for (const dest of DESTINATIONS) {
      try {
        await databases.createDocument(DATABASE_ID, "destinations", ID.unique(), dest);
        console.log(`✅ Added: ${dest.name}`);
      } catch (e) {
        console.error(`❌ Failed to add ${dest.name}:`, e.message);
      }
    }
    console.log("🎉 Seeding complete!");
  } else {
    console.log(`ℹ️ Database already has ${existingDests.total} destinations. Skipping seed.`);
  }

  console.log("✅ Setup Finished Successfully!");
}

setup().catch(console.error);
