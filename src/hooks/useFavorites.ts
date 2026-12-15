
import {useEffect, useState} from 'react';
import {
  getFavorites,
  saveFavorites,
} from '../storage/FavoritesStorage';

const useFavorites = () => {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const loadValues = async () => {
      const savedData = await getFavorites();
      setFavorites(savedData);
    };

    loadValues();
  }, []);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  const toggleFavorite = (symbol: string) => {
    setFavorites(prev => {
      if (prev.includes(symbol)) {
        return prev.filter(item => item !== symbol);
      }

      return [...prev, symbol];
    });
  };

  return {
    favorites,
    toggleFavorite,
  };
};

export default useFavorites;
