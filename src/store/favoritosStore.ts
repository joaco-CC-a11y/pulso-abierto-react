import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { CriptoId } from '../types/crypto';

interface FavoritosState {
  favoritos: CriptoId[];
  toggleFavorito: (id: CriptoId) => void;
  esFavorito: (id: CriptoId) => boolean;
}

export const useFavoritosStore = create<FavoritosState>()(
  persist(
    (set, get) => ({
      favoritos: [],
      toggleFavorito: (id: CriptoId) =>
        set((state) => ({
          favoritos: state.favoritos.includes(id)
            ? state.favoritos.filter((item) => item !== id)
            : [...state.favoritos, id],
        })),
      esFavorito: (id: CriptoId) => get().favoritos.includes(id),
    }),
    {
      name: 'pulso-abierto-favoritos',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);