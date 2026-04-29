import { databases, Query } from "../lib/appwrite";
import { DATABASE_ID, COLLECTIONS } from "../utils/constants";

// List all destinations with optional filters
export const listDestinations = async ({
  category,
  budget,
  search,
  sortBy,
  limit = 12,
  offset = 0,
} = {}) => {
  const queries = [Query.limit(limit), Query.offset(offset)];

  if (category) {
    queries.push(Query.equal("category", category));
  }

  if (budget) {
    queries.push(Query.equal("budget", budget));
  }

  if (search) {
    queries.push(Query.search("name", search));
  }

  // Sort
  if (sortBy === "rating") {
    queries.push(Query.orderDesc("rating"));
  } else if (sortBy === "name") {
    queries.push(Query.orderAsc("name"));
  } else {
    queries.push(Query.orderDesc("$createdAt"));
  }

  return await databases.listDocuments(
    DATABASE_ID,
    COLLECTIONS.DESTINATIONS,
    queries
  );
};

// Get a single destination by ID
export const getDestination = async (id) => {
  return await databases.getDocument(
    DATABASE_ID,
    COLLECTIONS.DESTINATIONS,
    id
  );
};

// List featured destinations
export const listFeaturedDestinations = async (limit = 6) => {
  return await databases.listDocuments(
    DATABASE_ID,
    COLLECTIONS.DESTINATIONS,
    [
      Query.equal("isFeatured", true),
      Query.limit(limit),
      Query.orderDesc("rating"),
    ]
  );
};

// List destinations by category
export const listByCategory = async (category, limit = 8) => {
  return await databases.listDocuments(
    DATABASE_ID,
    COLLECTIONS.DESTINATIONS,
    [
      Query.equal("category", category),
      Query.limit(limit),
      Query.orderDesc("rating"),
    ]
  );
};
