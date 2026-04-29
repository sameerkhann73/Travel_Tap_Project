import { create } from "zustand";
import { getUser, login, signup, logout } from "../services/authService";

const useAuthStore = create((set, get) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,

  // Initialize auth state on app load
  init: async () => {
    set({ isLoading: true });
    try {
      const user = await getUser();
      set({
        user,
        isAuthenticated: !!user,
        isLoading: false,
      });
    } catch {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  // Login
  login: async (email, password) => {
    await login(email, password);
    const user = await getUser();
    set({ user, isAuthenticated: true });
    return user;
  },

  // Signup
  signup: async (email, password, name) => {
    await signup(email, password, name);
    const user = await getUser();
    set({ user, isAuthenticated: true });
    return user;
  },

  // Logout
  logout: async () => {
    await logout();
    set({ user: null, isAuthenticated: false });
  },

  // Update user info in store
  setUser: (user) => set({ user, isAuthenticated: !!user }),
}));

export default useAuthStore;
