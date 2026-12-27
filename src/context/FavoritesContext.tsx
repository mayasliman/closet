
import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface FavoritesContextType {
  favorites: string[];
  loading: boolean;
  toggleFavorite: (id: string) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

export const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [],
  loading: true,
  toggleFavorite: () => {},
  removeFavorite: () => {},
  isFavorite: () => false,
});

interface FavoritesProviderProps {
  children: ReactNode;
}

export const FavoritesProvider = ({ children }: FavoritesProviderProps) => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const value = await AsyncStorage.getItem('favorites');

          if (value !== null) {
          setFavorites(JSON.parse(value));
        }
      } catch {
        Alert.alert('Error', 'Favorites could not be loaded.');
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();
  }, []);

  useEffect(() => {
    if (loading) return;

    const saveFavorites = async () => {
      try {
        await AsyncStorage.setItem(
          'favorites',
          JSON.stringify(favorites)
        );
      } catch {
        Alert.alert('Error', 'Favorites could not be saved.');
      }
    };

    saveFavorites();
  }, [favorites, loading]);

  const toggleFavorite = (id: string) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id]
    );
  };

  const removeFavorite = (id: string) => {
    setFavorites((current) =>
      current.filter((favoriteId) => favoriteId !== id)
    );
  };

  const isFavorite = (id: string) => favorites.includes(id);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        loading,
        toggleFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};
