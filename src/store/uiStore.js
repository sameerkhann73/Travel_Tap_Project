import { create } from "zustand";

const useUiStore = create((set) => ({
  // Mobile nav
  isMobileMenuOpen: false,
  toggleMobileMenu: () =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),

  // Search
  searchQuery: "",
  setSearchQuery: (searchQuery) => set({ searchQuery }),

  // Modals
  activeModal: null,
  modalData: null,
  openModal: (modal, data = null) =>
    set({ activeModal: modal, modalData: data }),
  closeModal: () => set({ activeModal: null, modalData: null }),

  // Toast notifications
  toasts: [],
  addToast: (toast) =>
    set((state) => ({
      toasts: [
        ...state.toasts,
        { id: Date.now(), ...toast },
      ],
    })),
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),

  // Explore page filters
  filters: {
    category: "",
    budget: "",
    rating: 0,
    sortBy: "newest",
  },
  setFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    })),
  resetFilters: () =>
    set({
      filters: {
        category: "",
        budget: "",
        rating: 0,
        sortBy: "newest",
      },
    }),
}));

export default useUiStore;
