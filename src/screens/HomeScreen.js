import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  Pressable,
} from 'react-native';
import DataItem from '../components/DataItem';
import { useFavoritesContext } from '../context/FavouriteItem';

const HomeScreen = ({ tickers, navigation }) => {
  const [value, setValue] = useState('');

  const { favorites, toggleFavorite } = useFavoritesContext();
  const [all,setAll] = useState('all');

  const filterValue = tickers.filter(item =>
    item.symbol.toLowerCase().includes(value.toLowerCase()),
  );

  const handleNavigation = selectedTicker => {
    navigation.navigate('Detail', {
      ticker: selectedTicker,
    });
  };

  const favoriteFilterValue = tickers.filter(item =>
    favorites.includes(item.symbol)
  );

  const displayedValue = all === 'all' ? filterValue : favoriteFilterValue

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crypto Assignment</Text>

      <View style={styles.toggleBar}>
        <Pressable
        onPress={() => setAll('all')}
        >
          <Text
          style = {{backgroundColor: 'lightblue',borderRadius: 10,margin:5,padding:10,fontSize:15,borderWidth:1}}
          >All</Text>
        </Pressable>

        <Pressable
        onPress={() => setAll('favorite')}
        >
          <Text
          style = {{backgroundColor: 'lightblue',borderRadius: 10,margin:5,padding:10,fontSize:15,borderWidth:1}}
          >Favorites</Text>
        </Pressable>
      </View>

      <TextInput
        style={styles.inputBox}
        placeholder="Search by symbol..."
        placeholderTextColor="grey"
        value={value}
        onChangeText={setValue}
      />

      <View style={styles.headerRow}>
        <Text style={[styles.headerText, styles.symbolColumn]}>Symbol</Text>
        <Text style={[styles.headerText, styles.priceColumn]}>Last Price</Text>
        <Text style={[styles.headerText, styles.changeColumn]}>24h Chng</Text>
        <Text style={[styles.headerText, styles.volumeColumn]}>Volume</Text>
      </View>

      <FlatList
        data={displayedValue}
        renderItem={({ item }) => (
          <DataItem
            item={item}
            onPress={handleNavigation}
            isFavorite={favorites.includes(item.symbol)}
            onToggleFavorite={toggleFavorite}
          />
        )}
        keyExtractor={item => item.symbol}
        contentContainerStyle={styles.list}
        />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingTop: 60,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: 'black',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  list: {
    paddingBottom: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 14,
    alignSelf: 'center',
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
  headerText: {
    fontSize: 10,
    color: '#888888',
    fontWeight: '600',
  },
  inputBox: {
    height: 45,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginHorizontal: 20,
    marginBottom: 20,
    borderColor: 'grey',
  },
  toggleBar:{
   justifyContent: 'center',
   flexDirection: 'row'
  }
});

export default HomeScreen;
