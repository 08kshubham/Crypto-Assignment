import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const RecentTrades = ({ trades = [] }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recent Trades</Text>

      <View style={styles.headerRow}>
        <Text style={styles.column}>Price</Text>
        <Text style={styles.column}>Size</Text>
        <Text style={styles.column}>Side</Text>
        <Text style={styles.column}>Time</Text>
      </View>

      {trades.map((item, index) => (
        <View key={`${item.timestamp}-${index}`} style={styles.row}>
          <Text style={styles.price}>
            ${Number(item.price).toLocaleString('en-US')}
          </Text>

          <Text style={styles.column}>
            {Number(item.size).toLocaleString('en-US')}
          </Text>

          <Text
            style={[
              styles.column,
              { color: item.seller_role === 'taker' ? 'green' : 'red' },
            ]}
          >
            {item.seller_role === 'taker' ? 'BUY' : 'SELL'}
          </Text>

          <Text style={styles.column}>
            {new Date(Number(item.timestamp) / 1000).toLocaleTimeString(
              'en-IN',
            )}
          </Text>
        </View>
      ))}

      {trades.length === 0 && (
        <Text style={styles.emptyText}>Waiting for trades...</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 18,
  },
  headerRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  column: {
    flex: 1,
    fontSize: 12,
    color: '#555555',
    textAlign: 'right',
  },
  price: {
    flex: 1,
    fontSize: 12,
    color: 'green',
  },
  emptyText: {
    color: 'grey',
    paddingVertical: 15,
  },
});

export default RecentTrades;
