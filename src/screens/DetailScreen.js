import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import WebSocketService from '../services/WebSocketService';
import OrderBook from '../components/OrderBook';
import RecentTrades from '../components/RecentTrades';
import { useFavoritesContext } from '../context/FavouriteItem';

const DetailScreen = ({ route, orderBook, trades }) => {
  const { ticker } = route.params;
  const { favorites, toggleFavorite } = useFavoritesContext();
  console.log('1111Favorites:', favorites);
  console.log('1111Toggle function:', toggleFavorite);
  console.log('1111Toggle type:', typeof toggleFavorite);

  const isFavorite = favorites.includes(ticker.symbol);

  console.log('1111Current Order Book:', orderBook);

  const change = Number(ticker.ltp_change_24h);

  useEffect(() => {
    WebSocketService.subscribeOrderBook(ticker.symbol);
    WebSocketService.subscribeTrades(ticker.symbol);

    return () => {
      WebSocketService.unsubscribeOrderBook(ticker.symbol);
      WebSocketService.unsubscribeTrades(ticker.symbol);
    };
  }, [ticker.symbol]);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.priceContainer}>
        <View style={styles.symbolRow}>
          <Text style={styles.symbol}>{ticker.symbol}</Text>

          <Text
            onPress={() => {
              console.log('1111Star pressed:', ticker.symbol);
              toggleFavorite(ticker.symbol);
              console.log('1111Toggle executed');
            }}
            style={[
              styles.favoriteIcon,
              { color: isFavorite ? '#F5A623' : '#999999' },
            ]}
          >
            {isFavorite ? '★' : '☆'}
          </Text>
        </View>

        <Text style={styles.price}>
          ${Number(ticker.close).toLocaleString('en-IN')}
        </Text>

        <Text style={[styles.change, { color: change >= 0 ? 'green' : 'red' }]}>
          {change >= 0 ? '+' : ''}
          {ticker.ltp_change_24h}%
        </Text>
      </View>

      <View style={styles.statsContainer}>
        <Text style={styles.infoText}>Mark Price: {ticker.mark_price}</Text>

        <Text style={styles.infoText}>24H High: {ticker.high}</Text>

        <Text style={styles.infoText}>24H Low: {ticker.low}</Text>

        <Text style={styles.infoText}>
          24H Volume: {Number(ticker.volume).toLocaleString('en-IN')}
        </Text>

        <Text style={styles.infoText}>
          Funding Rate:{' '}
          {Number(ticker.funding_rate).toLocaleString('en-IN', {
            maximumFractionDigits: 4,
          })}
          %
        </Text>
      </View>
      <OrderBook orderBook={orderBook} />
      <RecentTrades trades={trades} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  priceContainer: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  symbol: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'black',
  },

  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'black',
    marginTop: 12,
  },

  change: {
    fontSize: 15,
    marginTop: 8,
  },

  statsContainer: {
    padding: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 15,
  },

  infoText: {
    fontSize: 15,
    color: '#333333',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  symbolRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  favoriteIcon: {
    fontSize: 28,
    paddingHorizontal: 10,
  },
});

export default DetailScreen;
