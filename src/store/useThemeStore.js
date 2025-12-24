import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useThemeStore = create(
  persist(
    (set) => ({
      theme: 'system', // Estado inicial: puede ser 'light', 'dark' o 'system'
      setTheme: (newTheme) => set({ theme: newTheme }),
    }),
    {
      name: 'theme-storage', // Esto guarda la elección en LocalStorage automáticamente
    }
  )
);