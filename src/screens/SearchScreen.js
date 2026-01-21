import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  StatusBar,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Mock data for products in grid view
const ALL_PRODUCTS = [
  {
    id: '1',
    productName: 'Summer Dress',
    price: 'TSh 120,000',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Fashion',
  },
  {
    id: '2',
    productName: 'Wireless Earbuds',
    price: 'TSh 315,000',
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '3',
    productName: 'Modern Lamp',
    price: 'TSh 195,000',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Home',
  },
  {
    id: '4',
    productName: 'Leather Jacket',
    price: 'TSh 480,000',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Fashion',
  },
  {
    id: '5',
    productName: 'Smart Watch',
    price: 'TSh 610,000',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '6',
    productName: 'Sunglasses',
    price: 'TSh 145,000',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Fashion',
  },
  {
    id: '7',
    productName: 'Sneakers',
    price: 'TSh 220,000',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Fashion',
  },
  {
    id: '8',
    productName: 'Backpack',
    price: 'TSh 170,000',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Fashion',
  },
  {
    id: '9',
    productName: 'Coffee Maker',
    price: 'TSh 290,000',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Home',
  },
  // New mobile phone products
  {
    id: '10',
    productName: 'iPhone 13 Pro',
    price: 'TSh 2,350,000',
    image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '11',
    productName: 'Samsung Galaxy S21',
    price: 'TSh 1,890,000',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '12',
    productName: 'Google Pixel 6',
    price: 'TSh 1,650,000',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '13',
    productName: 'Xiaomi Mi 11',
    price: 'TSh 1,250,000',
    image: 'https://images.unsplash.com/photo-1598965402089-897c69523374?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '14',
    productName: 'OnePlus 9 Pro',
    price: 'TSh 1,750,000',
    image: 'https://images.unsplash.com/photo-1583573636246-18cb2246697f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '15',
    productName: 'Fitness Tracker',
    price: 'TSh 185,000',
    image: 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Sports',
  },
  {
    id: '16',
    productName: 'Yoga Mat',
    price: 'TSh 75,000',
    image: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Sports',
  },
  {
    id: '17',
    productName: 'Face Serum',
    price: 'TSh 120,000',
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Beauty',
  },
  {
    id: '18',
    productName: 'Children\'s Book',
    price: 'TSh 35,000',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Books',
  },
  {
    id: '19',
    productName: 'Teddy Bear',
    price: 'TSh 45,000',
    image: 'https://images.unsplash.com/photo-1563901935883-cb61f5d49be4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Toys',
  },
  // Add these new phones after the existing phones (after id: '14')
  {
    id: '20',
    productName: 'Huawei P50 Pro',
    price: 'TSh 1,850,000',
    image: 'https://images.unsplash.com/photo-1615649913524-21f720a0a0e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '21',
    productName: 'Oppo Find X5 Pro',
    price: 'TSh 1,790,000',
    image: 'https://images.unsplash.com/photo-1598327952558-4d1f526aae23?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '22',
    productName: 'Vivo X80 Pro',
    price: 'TSh 1,580,000',
    image: 'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '23',
    productName: 'Motorola Edge 30 Pro',
    price: 'TSh 1,450,000',
    image: 'https://images.unsplash.com/photo-1533228876829-65c94e7b5025?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '24',
    productName: 'Realme GT 2 Pro',
    price: 'TSh 1,350,000',
    image: 'https://images.unsplash.com/photo-1570891836654-32f9c2e0ed6c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '25',
    productName: 'Nokia X30 5G',
    price: 'TSh 950,000',
    image: 'https://images.unsplash.com/photo-1589634749000-1e72e2c0c866?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '26',
    productName: 'Infinix Zero Ultra',
    price: 'TSh 720,000',
    image: 'https://images.unsplash.com/photo-1587714656374-fb3c9c3a4977?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '27',
    productName: 'Tecno Phantom X2 Pro',
    price: 'TSh 850,000',
    image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '28',
    productName: 'Itel S23',
    price: 'TSh 380,000',
    image: 'https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
  {
    id: '29',
    productName: 'Nothing Phone (1)',
    price: 'TSh 1,200,000',
    image: 'https://images.unsplash.com/photo-1490885578174-acda8905c2c6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    category: 'Electronics',
  },
];

// Calculate width for a 2-column grid with spacing
const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 30) / 2; // 2 columns with padding

const SearchScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [filteredProducts, setFilteredProducts] = useState(ALL_PRODUCTS);
  const [isLoading, setIsLoading] = useState(false);

  // Filter products based on category and search query
  useEffect(() => {
    setIsLoading(true);
    
    // Simulate network delay
    setTimeout(() => {
      let results = [...ALL_PRODUCTS];
      
      // Filter by category if not "All"
      if (activeCategory !== 'All') {
        results = results.filter(product => product.category === activeCategory);
      }
      
      // Filter by search query if exists
      if (searchQuery.trim()) {
        const lowercaseQuery = searchQuery.toLowerCase().trim();
        results = results.filter(product => 
          product.productName.toLowerCase().includes(lowercaseQuery) ||
          product.category.toLowerCase().includes(lowercaseQuery)
        );
      }
      
      setFilteredProducts(results);
      setIsLoading(false);
    }, 300);
  }, [activeCategory, searchQuery]);

  const handleSearch = (text) => {
    setSearchQuery(text);
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const handleCategoryPress = (category) => {
    setActiveCategory(category);
  };

  const navigateToProductDetails = (product) => {
    navigation.navigate('ProductDetails', { product });
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.gridItem}
      onPress={() => navigateToProductDetails(item)}
      activeOpacity={0.7}
    >
      <Image source={{ uri: item.image }} style={styles.gridImage} />
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={1}>{item.productName}</Text>
        <Text style={styles.priceText}>{item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  // Categories list
  const categories = [
    'All', 'Fashion', 'Electronics', 'Home', 'Beauty', 'Sports', 'Toys', 'Books'
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Search</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search products, brands, and more..."
          value={searchQuery}
          onChangeText={handleSearch}
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity 
            style={styles.clearButton} 
            onPress={clearSearch}
          >
            <Ionicons name="close-circle" size={20} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      {/* Categories */}
      <View>
        <FlatList
          horizontal
          data={categories}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={[
                styles.categoryItem,
                item === activeCategory && styles.categoryActive
              ]}
              onPress={() => handleCategoryPress(item)}
              activeOpacity={0.7}
            >
              <Text 
                style={[
                  styles.categoryText,
                  item === activeCategory && styles.categoryTextActive
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Product Grid */}
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#E1306C" />
        </View>
      ) : (
        <>
          {filteredProducts.length === 0 ? (
            <View style={styles.noResultsContainer}>
              <Ionicons name="search-outline" size={60} color="#ccc" />
              <Text style={styles.noResultsText}>No products found</Text>
              <Text style={styles.noResultsSubText}>Try a different search or category</Text>
            </View>
          ) : (
            <FlatList
              data={filteredProducts}
              renderItem={renderItem}
              keyExtractor={(item) => item.id}
              numColumns={2}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.gridContainer}
            />
          )}
        </>
      )}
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
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 15,
    height: 50,
    borderBottomWidth: 0.5,
    borderBottomColor: '#DADADA',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    margin: 15,
    paddingHorizontal: 10,
    height: 40,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 15,
    color: '#333',
  },
  clearButton: {
    padding: 5,
  },
  categoriesList: {
    paddingHorizontal: 15,
    paddingBottom: 10,
  },
  categoryItem: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
  },
  categoryActive: {
    backgroundColor: '#E1306C',
  },
  categoryText: {
    fontSize: 13,
    color: '#333',
  },
  categoryTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  gridContainer: {
    padding: 15,
  },
  gridItem: {
    width: COLUMN_WIDTH,
    marginBottom: 15,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    marginHorizontal: 5,
  },
  gridImage: {
    width: '100%',
    height: COLUMN_WIDTH * 1.2,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  productInfo: {
    padding: 10,
  },
  productName: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 5,
    color: '#333',
  },
  priceText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#E1306C',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    color: '#666',
  },
  noResultsSubText: {
    fontSize: 14,
    color: '#999',
    marginTop: 10,
    textAlign: 'center',
  },
});

export default SearchScreen; 