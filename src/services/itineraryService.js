import { databases, ID, Query } from "../lib/appwrite";
import { DATABASE_ID, COLLECTIONS } from "../utils/constants";

// Create a new itinerary
export const createItinerary = async (data) => {
  return await databases.createDocument(
    DATABASE_ID,
    COLLECTIONS.ITINERARIES,
    ID.unique(),
    {
      ...data,
      days: JSON.stringify(data.days || []),
    }
  );
};

// Update an itinerary
export const updateItinerary = async (id, data) => {
  const payload = { ...data };
  if (payload.days && typeof payload.days !== "string") {
    payload.days = JSON.stringify(payload.days);
  }
  return await databases.updateDocument(
    DATABASE_ID,
    COLLECTIONS.ITINERARIES,
    id,
    payload
  );
};

// Get a single itinerary
export const getItinerary = async (id) => {
  const doc = await databases.getDocument(
    DATABASE_ID,
    COLLECTIONS.ITINERARIES,
    id
  );
  // Parse days JSON
  if (doc.days && typeof doc.days === "string") {
    doc.days = JSON.parse(doc.days);
  }
  return doc;
};

// List user's itineraries
export const listUserItineraries = async (userId) => {
  const result = await databases.listDocuments(
    DATABASE_ID,
    COLLECTIONS.ITINERARIES,
    [
      Query.equal("userId", userId),
      Query.orderDesc("$createdAt"),
    ]
  );
  // Parse days for each
  result.documents = result.documents.map((doc) => ({
    ...doc,
    days: doc.days && typeof doc.days === "string" ? JSON.parse(doc.days) : doc.days || [],
  }));
  return result;
};

// Delete an itinerary
export const deleteItinerary = async (id) => {
  return await databases.deleteDocument(
    DATABASE_ID,
    COLLECTIONS.ITINERARIES,
    id
  );
};

// List public itineraries
export const listPublicItineraries = async (limit = 10) => {
  const result = await databases.listDocuments(
    DATABASE_ID,
    COLLECTIONS.ITINERARIES,
    [
      Query.equal("isPublic", true),
      Query.limit(limit),
      Query.orderDesc("$createdAt"),
    ]
  );
  result.documents = result.documents.map((doc) => ({
    ...doc,
    days: doc.days && typeof doc.days === "string" ? JSON.parse(doc.days) : doc.days || [],
  }));
  return result;
};
