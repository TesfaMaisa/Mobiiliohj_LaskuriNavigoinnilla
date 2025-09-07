import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Button, FlatList, TextInput} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './Homescreen';
import History from './History';

export default function App() {

  const Stack = createNativeStackNavigator();
  

  


  return (
        <NavigationContainer>
          <Stack.Navigator>
          <Stack.Screen name="Laskin" component={HomeScreen}/>
          <Stack.Screen name="Historia" component={History}/>
      </Stack.Navigator>
      </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ff0404ff',
    alignItems: 'center',
    justifyContent:'space-around',
  },
});
