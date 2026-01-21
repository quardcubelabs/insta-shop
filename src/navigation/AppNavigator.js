import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet } from 'react-native';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import ReelsScreen from '../screens/ReelsScreen';

// Conditionally import screens to avoid errors if they don't exist
let AddProductScreen = null;

try {
  AddProductScreen = require('../screens/AddProductScreen').default;
} catch (error) {
  AddProductScreen = () => <View style={{flex:1, justifyContent:'center', alignItems:'center'}}><Text>Add Product Screen</Text></View>;
}

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Feed" 
        component={HomeScreen} 
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="ProductDetails" 
        component={ProductDetailsScreen}
        options={{ title: 'Product Details' }}
      />
      <Stack.Screen 
        name="Checkout" 
        component={CheckoutScreen}
        options={{ title: 'Checkout' }}
      />
    </Stack.Navigator>
  );
};

// Custom tab bar icons
const TabBarIcon = ({ focused, name, label }) => {
  return (
    <View style={styles.tabIconContainer}>
      <Ionicons 
        name={name} 
        size={24} 
        color={focused ? '#E1306C' : '#999'} 
      />
      <Text style={[
        styles.tabLabel,
        { color: focused ? '#E1306C' : '#999' }
      ]}>
        {label}
      </Text>
    </View>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: styles.tabBar,
          tabBarShowLabel: false,
          headerShown: false,
        }}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeStack} 
          options={{
            tabBarIcon: ({ focused }) => (
              <TabBarIcon 
                focused={focused} 
                name={focused ? 'home' : 'home-outline'} 
                label="Home"
              />
            ),
          }}
        />
        <Tab.Screen 
          name="Search" 
          component={SearchScreen} 
          options={{
            tabBarIcon: ({ focused }) => (
              <TabBarIcon 
                focused={focused} 
                name={focused ? 'search' : 'search-outline'} 
                label="Search"
              />
            ),
          }}
        />
        <Tab.Screen 
          name="AddProduct" 
          component={AddProductScreen} 
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.addButtonContainer}>
                <View
                  style={[styles.addButton, {backgroundColor: '#E1306C'}]}
                >
                  <Ionicons name="add" size={30} color="#fff" />
                </View>
                <Text style={[
                  styles.tabLabel,
                  { color: focused ? '#E1306C' : '#999' }
                ]}>
                  Add
                </Text>
              </View>
            ),
          }}
        />
        <Tab.Screen 
          name="Reels" 
          component={ReelsScreen} 
          options={{
            tabBarIcon: ({ focused }) => (
              <TabBarIcon 
                focused={focused} 
                name={focused ? 'film' : 'film-outline'} 
                label="Reels"
              />
            ),
          }}
        />
        <Tab.Screen 
          name="Cart" 
          component={CartScreen} 
          options={{
            tabBarIcon: ({ focused }) => (
              <TabBarIcon 
                focused={focused} 
                name={focused ? 'cart' : 'cart-outline'} 
                label="Cart"
              />
            ),
          }}
        />
        <Tab.Screen 
          name="Profile" 
          component={ProfileScreen} 
          options={{
            tabBarIcon: ({ focused }) => (
              <TabBarIcon 
                focused={focused} 
                name={focused ? 'person' : 'person-outline'} 
                label="Profile"
              />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    height: 65,
    paddingTop: 5,
    paddingBottom: 5,
    borderTopWidth: 1,
    borderTopColor: '#EFEFEF',
    backgroundColor: '#FFFFFF',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    fontSize: 10,
    marginTop: 2,
  },
  addButtonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
});

export default AppNavigator; 