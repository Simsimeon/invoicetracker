import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useStore = create(persist((set) => ({
    isDarkMode: window.matchMedia('(prefers-color-scheme: dark)').matches,
    invoices: [],
    addInvoice: (invoice) => set((state) => ({ invoices: [...state.invoices, invoice] })),
    removeInvoice: (id) => set((state) => ({ invoices: state.invoices.filter((invoice) => invoice.id !== id) })),
    updateInvoice: (id, updatedInvoice) => set((state) => ({ invoices: state.invoices.map((invoice) => invoice.id === id ? updatedInvoice : invoice) })),

    toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
    clearInvoices: () => set({ invoices: [] }),
}), {
    name: "invoices-storage-v2", // Bump version to clear any stale state
    storage: createJSONStorage(() => localStorage),
}));
