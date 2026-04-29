import { account, ID } from "../lib/appwrite";

// Sign up a new user
export const signup = async (email, password, name) => {
  const user = await account.create(ID.unique(), email, password, name);
  // Automatically log them in after signup
  await account.createEmailPasswordSession(email, password);
  return user;
};

// Log in
export const login = async (email, password) => {
  return await account.createEmailPasswordSession(email, password);
};

// Log out current session
export const logout = async () => {
  return await account.deleteSession("current");
};

// Get current logged-in user
export const getUser = async () => {
  try {
    return await account.get();
  } catch {
    return null;
  }
};

// Update user name
export const updateName = async (name) => {
  return await account.updateName(name);
};

// Update user email
export const updateEmail = async (email, password) => {
  return await account.updateEmail(email, password);
};

// Update user password
export const updatePassword = async (newPassword, oldPassword) => {
  return await account.updatePassword(newPassword, oldPassword);
};
