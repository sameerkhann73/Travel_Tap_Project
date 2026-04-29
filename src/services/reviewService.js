import { databases, ID, Query } from "../lib/appwrite";
import { DATABASE_ID, COLLECTIONS } from "../utils/constants";

// Create a review
export const createReview = async (data) => {
  return await databases.createDocument(
    DATABASE_ID,
    COLLECTIONS.REVIEWS,
    ID.unique(),
    data
  );
};

// List reviews for a destination
export const listReviews = async (destinationId, limit = 20) => {
  return await databases.listDocuments(
    DATABASE_ID,
    COLLECTIONS.REVIEWS,
    [
      Query.equal("destinationId", destinationId),
      Query.orderDesc("$createdAt"),
      Query.limit(limit),
    ]
  );
};

// List reviews by a user
export const listUserReviews = async (userId, limit = 20) => {
  return await databases.listDocuments(
    DATABASE_ID,
    COLLECTIONS.REVIEWS,
    [
      Query.equal("userId", userId),
      Query.orderDesc("$createdAt"),
      Query.limit(limit),
    ]
  );
};

// Delete a review
export const deleteReview = async (id) => {
  return await databases.deleteDocument(
    DATABASE_ID,
    COLLECTIONS.REVIEWS,
    id
  );
};

// Update a review
export const updateReview = async (id, data) => {
  return await databases.updateDocument(
    DATABASE_ID,
    COLLECTIONS.REVIEWS,
    id,
    data
  );
};
