import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = ({ tickers, orderBooks, allTrades }) => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home">
          {screenProps => (
            <HomeScreen navigation={screenProps.navigation} tickers={tickers} />
          )}
        </Stack.Screen>

        <Stack.Screen name="Detail">
          {screenProps => (
            <DetailScreen
              navigation={screenProps.navigation}
              route={screenProps.route}
              orderBook={orderBooks[screenProps.route.params.ticker.symbol]}
              trades = {allTrades[screenProps.route.params.ticker.symbol]}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
