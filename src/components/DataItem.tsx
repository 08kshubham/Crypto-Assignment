
import React from 'react';
import {View, Text, StyleSheet, Pressable} from 'react-native';

const DataItem = ({
  item,
  onPress,
  isFavorite,
  onToggleFavorite,
}) => {
  const change = Number(item.ltp_change_24h);
    console.log('1111Change:', change);

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.row}
        onPress={() => onPress(item)}>
        <Text style={[styles.symbolColumn, styles.rowText]}>
          {item.symbol}
        </Text>

        <Text style={[styles.priceColumn, styles.rowText]}>
          ${Number(item.close).toLocaleString('en-US')}
        </Text>

        <Text
          style={[
            styles.changeColumn,
            styles.rowText,
            {color: change >= 0 ? 'green' : 'red'},
          ]}>
          {change >= 0 ? '+' : ''}
          {change}%
        </Text>

        <Text style={[styles.volumeColumn, styles.rowText]}>
          {Number(item.volume).toLocaleString('en-US', {
            maximumFractionDigits: 2,
          })}
        </Text>
      </Pressable>

      <Pressable
        style={styles.favoriteButton}
        onPress={() => onToggleFavorite(item.symbol)}>
        <Text style={{fontSize: 22, color: isFavorite ? '#F5A623' : '#999'}}>
          {isFavorite ? '★' : '☆'}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  symbolColumn: {
    flex: 1.1,
    textAlign: 'left',
  },
  priceColumn: {
    flex: 1.2,
    textAlign: 'right',
  },
  changeColumn: {
    flex: 1,
    textAlign: 'right',
  },
  volumeColumn: {
    flex: 1.1,
    textAlign: 'right',
  },
  rowText: {
    fontSize: 11,
    color: 'black',
  },
  favoriteButton: {
    paddingLeft: 12,
  },
});

export default DataItem;
