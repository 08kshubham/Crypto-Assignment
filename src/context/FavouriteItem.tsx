
import React, {createContext, useContext} from 'react';
import useFavorites from '../hooks/useFavorites';

type FavoritesContextType = {
  favorites: string[];
  toggleFavorite: (symbol: string) => void;
};

const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined,
);

export const FavoritesProvider = ({children}:any) => {
  const {favorites, toggleFavorite} = useFavorites();

  return (
    <FavoritesContext.Provider value={{favorites, toggleFavorite}}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavoritesContext = () => {
  const context = useContext(FavoritesContext);

  return context;
};
