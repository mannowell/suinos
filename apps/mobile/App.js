// App.js
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { initDatabase } from './data/db';

import HomeScreen from './screens/HomeScreen';
import PavilionDetailScreen from './screens/PavilionDetailScreen';
import CheckFormScreen from './screens/CheckFormScreen';
import ReportsScreen from './screens/ReportsScreen';

const Stack = createStackNavigator();

export default function App() {
  useEffect(() => {
    initDatabase();
  }, []);

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#2E7D32',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'SuinoCare - Pavilhões' }}
        />
        <Stack.Screen 
          name="PavilionDetail" 
          component={PavilionDetailScreen} 
          options={({ route }) => ({ title: `${route.params.pavilion.name}` })}
        />
        <Stack.Screen 
          name="CheckForm" 
          component={CheckFormScreen} 
          options={({ route }) => ({ 
            title: `Registro - Parque ${route.params.parqueNumber}` 
          })}
        />
        <Stack.Screen 
          name="Reports" 
          component={ReportsScreen} 
          options={{ title: 'Relatório Diário' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}