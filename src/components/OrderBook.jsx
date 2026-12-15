
import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const OrderBook = ({orderBook}) => {
  if (!orderBook) {
    return 
  }

  const bids = orderBook.bids.slice(0, 8);
  const asks = orderBook.asks.slice(0, 8);

    console.log('1111Asks:', asks);
      console.log('1111Bids:', bids);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Book</Text>

      <View style={styles.headerRow}>
        <Text style={styles.headerText}>Price</Text>
        <Text style={styles.headerText}>Size</Text>
      </View>

      <Text style={styles.subTitle}>Bids</Text>

      {bids.map((item, index) => (
        <View key={index} style={styles.row}>
          <Text style={styles.bidPrice}>
            {Number(item[0]).toLocaleString('en-US')}
          </Text>
          <Text style={styles.quantity}>
            {Number(item[1]).toFixed(4)}
          </Text>
        </View>
      ))}

      <Text style={styles.subTitle}>Asks</Text>

      {asks.map((item, index) => (
        <View key={index} style={styles.row}>
          <Text style={styles.askPrice}>
            {Number(item[0]).toLocaleString('en-US')}
          </Text>
          <Text style={styles.quantity}>
            {Number(item[1]).toFixed(4)}
          </Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 18,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  headerText: {
    fontSize: 13,
    color: '#888888',
  },
  subTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: 'black',
    marginTop: 16,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  bidPrice: {
    color: 'green',
    fontSize: 13,
  },
  askPrice: {
    color: 'red',
    fontSize: 13,
  },
  quantity: {
    color: 'black',
    fontSize: 13,
  },
  emptyText: {
    padding: 20,
    color: 'grey',
  },
});

export default OrderBook;
