import React, { useEffect, useState } from 'react';
import WebSocketService from './src/services/WebSocketService';
import HomeScreen from './src/screens/HomeScreen';
import AppNavigator from './src/navigation/AppNavigator';
import useCryptoData from './src/hooks/useCryptoData';
import { FavoritesProvider } from './src/context/FavouriteItem';

const App = () => {
  const { tickers, orderBooks, allTrades } = useCryptoData();

  return (
    <FavoritesProvider>
      <AppNavigator
        tickers={tickers}
        orderBooks={orderBooks}
        allTrades={allTrades}
      />
    </FavoritesProvider>
  );
};

export default App;
