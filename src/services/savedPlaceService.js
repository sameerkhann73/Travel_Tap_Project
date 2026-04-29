import { databases, ID, Query } from "../lib/appwrite";
import { DATABASE_ID, COLLECTIONS } from "../utils/constants";

// Save a place (bookmark)
export const savePlace = async (userId, destinationId) => {
  return await databases.createDocument(
    DATABASE_ID,
    COLLECTIONS.SAVED_PLACES,
    ID.unique(),
    { userId, destinationId }
  );
};

// Remove a saved place
export const unsavePlace = async (documentId) => {
  return await databases.deleteDocument(
    DATABASE_ID,
    COLLECTIONS.SAVED_PLACES,
    documentId
  );
};

// Check if a destination is saved by a user
export const isPlaceSaved = async (userId, destinationId) => {
  const result = await databases.listDocuments(
    DATABASE_ID,
    COLLECTIONS.SAVED_PLACES,
    [
      Query.equal("userId", userId),
      Query.equal("destinationId", destinationId),
      Query.limit(1),
    ]
  );
  return result.documents.length > 0 ? result.documents[0] : null;
};

// List user's saved places
export const listSavedPlaces = async (userId) => {
  return await databases.listDocuments(
    DATABASE_ID,
    COLLECTIONS.SAVED_PLACES,
    [
      Query.equal("userId", userId),
      Query.orderDesc("$createdAt"),
    ]
  );
};
