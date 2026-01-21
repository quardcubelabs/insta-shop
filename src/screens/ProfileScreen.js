import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  Dimensions,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Mock user data
const USER = {
  username: 'yourshop',
  name: 'Your Shop Name',
  bio: 'Welcome to our official shop. We offer the latest trends in fashion, tech, and home decor.',
  profileImage: 'https://randomuser.me/api/portraits/women/75.jpg',
  website: 'www.yourshop.com',
  followers: 10500,
  following: 235,
  posts: 42,
};

// Mock order history
const ORDERS = [
  {
    id: '1',
    date: '15 Oct 2023',
    total: 435000,
    items: 2,
    status: 'Delivered',
  },
  {
    id: '2',
    date: '30 Sep 2023',
    total: 120000,
    items: 1,
    status: 'Delivered',
  },
  {
    id: '3',
    date: '10 Aug 2023',
    total: 315000,
    items: 3,
    status: 'Delivered',
  },
];

// Mock saved products
const SAVED_PRODUCTS = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
  },
];

// Calculate width for grid items that fit properly
const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 6) / 3; // 3 columns with 2px spacing between

const ProfileScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('saved');

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num;
  };

  const formatCurrency = (amount) => {
    return 'TSh ' + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const renderOrderItem = ({ item }) => (
    <TouchableOpacity style={styles.orderItem}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderDate}>{item.date}</Text>
        <Text style={[
          styles.orderStatus,
          { color: item.status === 'Delivered' ? '#4CAF50' : '#E1306C' }
        ]}>
          {item.status}
        </Text>
      </View>
      <View style={styles.orderDetails}>
        <Text style={styles.orderItems}>{item.items} items</Text>
        <Text style={styles.orderTotal}>{formatCurrency(item.total)}</Text>
      </View>
      <View style={styles.orderActions}>
        <TouchableOpacity style={styles.orderButton}>
          <Text style={styles.orderButtonText}>Details</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.orderButton}>
          <Text style={styles.orderButtonText}>Track</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderSavedItem = ({ item }) => (
    <TouchableOpacity style={styles.savedItem}>
      <Image source={{ uri: item.image }} style={styles.savedImage} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{USER.username}</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="add-circle-outline" size={24} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="menu-outline" size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.profileInfo}>
            <Image source={{ uri: USER.profileImage }} style={styles.profileImage} />
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{USER.posts}</Text>
                <Text style={styles.statLabel}>Posts</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{formatNumber(USER.followers)}</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{formatNumber(USER.following)}</Text>
                <Text style={styles.statLabel}>Following</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.bioContainer}>
            <Text style={styles.username}>{USER.name}</Text>
            <Text style={styles.bio}>{USER.bio}</Text>
            <Text style={styles.website}>{USER.website}</Text>
          </View>
          
          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity style={styles.editProfileButton}>
              <Text style={styles.editProfileText}>Edit Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.shareProfileButton}>
              <Ionicons name="share-social" size={16} color="#000" />
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Section Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'saved' && styles.activeTab]}
            onPress={() => setActiveTab('saved')}
          >
            <Ionicons name="bookmark" size={22} color={activeTab === 'saved' ? "#E1306C" : "#666"} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'orders' && styles.activeTab]}
            onPress={() => setActiveTab('orders')}
          >
            <Ionicons name="list" size={22} color={activeTab === 'orders' ? "#E1306C" : "#666"} />
          </TouchableOpacity>
        </View>
        
        {/* Saved Items (Grid like Instagram) */}
        {activeTab === 'saved' && (
          <View style={styles.savedContainer}>
            <FlatList
              data={SAVED_PRODUCTS}
              renderItem={renderSavedItem}
              keyExtractor={item => item.id}
              numColumns={3}
              scrollEnabled={false}
            />
          </View>
        )}
        
        {/* Order History */}
        {activeTab === 'orders' && (
          <View style={styles.ordersContainer}>
            <Text style={styles.sectionTitle}>Recent Orders</Text>
            <FlatList
              data={ORDERS}
              renderItem={renderOrderItem}
              keyExtractor={item => item.id}
              scrollEnabled={false}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    height: 44,
    borderBottomWidth: 0.5,
    borderBottomColor: '#DADADA',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginLeft: 15,
    padding: 5,
  },
  profileHeader: {
    padding: 15,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#E1306C',
  },
  statsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginLeft: 15,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  bioContainer: {
    marginTop: 15,
  },
  username: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  bio: {
    marginTop: 5,
    color: '#333',
    fontSize: 14,
    lineHeight: 18,
  },
  website: {
    marginTop: 5,
    color: '#3897f0',
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    marginTop: 15,
  },
  editProfileButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    paddingVertical: 6,
    alignItems: 'center',
    marginRight: 10,
  },
  editProfileText: {
    fontWeight: 'bold',
  },
  shareProfileButton: {
    width: 36,
    height: 33,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#EFEFEF',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#E1306C',
  },
  tabText: {
    fontWeight: 'bold',
  },
  savedContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  savedItem: {
    width: COLUMN_WIDTH,
    height: COLUMN_WIDTH,
    padding: 1,
  },
  savedImage: {
    width: '100%',
    height: '100%',
  },
  ordersContainer: {
    marginTop: 10,
    paddingHorizontal: 15,
    paddingBottom: 30,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  orderItem: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  orderDate: {
    fontWeight: 'bold',
  },
  orderStatus: {
    fontWeight: 'bold',
  },
  orderDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  orderTotal: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  orderActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  orderButton: {
    backgroundColor: '#E1306C',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
    marginLeft: 10,
  },
  orderButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default ProfileScreen; 