import React, { useState, useCallback, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  Image, 
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
  Dimensions,
  ToastAndroid,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Feather from '@expo/vector-icons/Feather';

const { width } = Dimensions.get('window');

// Import shared data (to simulate a shared data store)
import { ALL_PRODUCTS } from '../data/products';
import { getFeaturedProducts, getNewArrivals } from '../data/products';

// Initial batch of products
const INITIAL_PRODUCTS = [
  {
    id: '1',
    user: 'fashionstore',
    userImage: 'https://randomuser.me/api/portraits/women/43.jpg',
    productName: 'Summer Dress',
    price: 'TSh 120,000',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Beautiful summer dress, perfect for beach days and casual outings.',
    likes: 342,
  },
  {
    id: '2',
    user: 'techgadgets',
    userImage: 'https://randomuser.me/api/portraits/men/32.jpg',
    productName: 'Wireless Earbuds',
    price: 'TSh 315,000',
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'High-quality wireless earbuds with noise cancellation.',
    likes: 568,
  },
  {
    id: '3',
    user: 'homedesign',
    userImage: 'https://randomuser.me/api/portraits/women/65.jpg',
    productName: 'Modern Lamp',
    price: 'TSh 195,000',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Elegant modern lamp for your living room or bedroom.',
    likes: 226,
  },
  {
    id: '4',
    user: 'mobilehub',
    userImage: 'https://randomuser.me/api/portraits/men/85.jpg',
    productName: 'iPhone 13 Pro Max',
    price: 'TSh 2,350,000',
    image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'The latest iPhone with A15 Bionic chip, Pro camera system and incredible battery life.',
    likes: 987,
  },
  {
    id: '5',
    user: 'samsungofficial',
    userImage: 'https://randomuser.me/api/portraits/women/28.jpg',
    productName: 'Samsung Galaxy S21 Ultra',
    price: 'TSh 1,890,000',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Experience next-level performance with this flagship smartphone featuring a 108MP camera and 120Hz display.',
    likes: 754,
  },
  {
    id: '6',
    user: 'pixelfans',
    userImage: 'https://randomuser.me/api/portraits/men/22.jpg',
    productName: 'Google Pixel 6 Pro',
    price: 'TSh 1,650,000',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Google\'s best smartphone yet with the custom Tensor chip and amazing photography capabilities.',
    likes: 432,
  },
  {
    id: '7',
    user: 'huaweiofficial',
    userImage: 'https://randomuser.me/api/portraits/women/33.jpg',
    productName: 'Huawei P50 Pro',
    price: 'TSh 1,850,000',
    image: 'https://images.unsplash.com/photo-1615649913524-21f720a0a0e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Huawei\'s premium flagship with exceptional camera system and sleek design.',
    likes: 623,
  },
  {
    id: '8',
    user: 'infinixmobile',
    userImage: 'https://randomuser.me/api/portraits/men/52.jpg',
    productName: 'Infinix Zero Ultra',
    price: 'TSh 720,000',
    image: 'https://images.unsplash.com/photo-1587714656374-fb3c9c3a4977?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Flagship killer with 200MP camera, 180W fast charging and curved AMOLED display.',
    likes: 415,
  },
  {
    id: '9',
    user: 'technomobile',
    userImage: 'https://randomuser.me/api/portraits/women/46.jpg',
    productName: 'Tecno Phantom X2 Pro',
    price: 'TSh 850,000',
    image: 'https://images.unsplash.com/photo-1545127398-14699f92334b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Premium smartphone with retractable portrait lens, MediaTek Dimensity 9000 processor and premium build quality.',
    likes: 374,
  },
];

// More products for infinite scrolling
const MORE_PRODUCTS = [
  {
    id: '10',
    user: 'fashiontrends',
    userImage: 'https://randomuser.me/api/portraits/women/23.jpg',
    productName: 'Winter Jacket',
    price: 'TSh 250,000',
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Stay warm and stylish with this premium winter jacket, perfect for cold weather.',
    likes: 289,
  },
  {
    id: '11',
    user: 'sportsgear',
    userImage: 'https://randomuser.me/api/portraits/men/45.jpg',
    productName: 'Running Shoes',
    price: 'TSh 180,000',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Professional running shoes with advanced cushioning and support for maximum comfort.',
    likes: 521,
  },
  {
    id: '12',
    user: 'homeessentials',
    userImage: 'https://randomuser.me/api/portraits/women/37.jpg',
    productName: 'Coffee Maker',
    price: 'TSh 220,000',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Premium coffee maker that brews perfect coffee every time, with programmable settings.',
    likes: 347,
  },
  {
    id: '13',
    user: 'xiaomiofficial',
    userImage: 'https://randomuser.me/api/portraits/men/67.jpg',
    productName: 'Xiaomi Mi 11',
    price: 'TSh 1,250,000',
    image: 'https://images.unsplash.com/photo-1598965402089-897c69523374?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Powerful performance with Snapdragon 888, 108MP camera and 120Hz AMOLED display.',
    likes: 678,
  },
  {
    id: '14',
    user: 'oppostore',
    userImage: 'https://randomuser.me/api/portraits/women/55.jpg',
    productName: 'Oppo Find X5 Pro',
    price: 'TSh 1,790,000',
    image: 'https://images.unsplash.com/photo-1598327952558-4d1f526aae23?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Cutting-edge smartphone with Hasselblad camera system and stunning design.',
    likes: 492,
  },
  {
    id: '15',
    user: 'vivomobile',
    userImage: 'https://randomuser.me/api/portraits/men/72.jpg',
    productName: 'Vivo X80 Pro',
    price: 'TSh 1,580,000',
    image: 'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    description: 'Photography focused smartphone with ZEISS optics and professional portrait mode.',
    likes: 408,
  },
];

// Shop data for the top carousel
const SHOPS = [
  {
    id: 'shop1',
    name: 'Fashion Store',
    image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    followers: '10.5k',
    rating: 4.8,
  },
  {
    id: 'shop2',
    name: 'Tech Gadgets',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    followers: '8.2k',
    rating: 4.7,
  },
  {
    id: 'shop3',
    name: 'Home Design',
    image: 'https://images.unsplash.com/photo-1529113241001-b495badd8d44?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    followers: '6.9k',
    rating: 4.5,
  },
  {
    id: 'shop4',
    name: 'Mobile Hub',
    image: 'https://images.unsplash.com/photo-1561446121-3a5755911ea3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    followers: '15.3k',
    rating: 4.9,
  },
  {
    id: 'shop5',
    name: 'Samsung Official',
    image: 'https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
    followers: '20.7k',
    rating: 4.8,
  },
];

// Mock data for stories
const STORIES = [
  {
    id: '1',
    user: 'fashionstore',
    userImage: 'https://randomuser.me/api/portraits/women/43.jpg',
    hasNewStory: true,
  },
  {
    id: '2',
    user: 'techgadgets',
    userImage: 'https://randomuser.me/api/portraits/men/32.jpg',
    hasNewStory: true,
  },
  {
    id: '3',
    user: 'homedesign',
    userImage: 'https://randomuser.me/api/portraits/women/65.jpg',
    hasNewStory: true,
  },
  {
    id: '4',
    user: 'streetwear',
    userImage: 'https://randomuser.me/api/portraits/men/45.jpg',
    hasNewStory: false,
  },
  {
    id: '5',
    user: 'mobilehub',
    userImage: 'https://randomuser.me/api/portraits/men/85.jpg',
    hasNewStory: true,
  },
  {
    id: '6',
    user: 'samsungofficial',
    userImage: 'https://randomuser.me/api/portraits/women/28.jpg',
    hasNewStory: true,
  },
  {
    id: '7',
    user: 'pixelfans',
    userImage: 'https://randomuser.me/api/portraits/men/22.jpg',
    hasNewStory: true,
  },
  {
    id: '8',
    user: 'huaweiofficial',
    userImage: 'https://randomuser.me/api/portraits/women/33.jpg',
    hasNewStory: true,
  },
  {
    id: '9',
    user: 'infinixmobile',
    userImage: 'https://randomuser.me/api/portraits/men/52.jpg',
    hasNewStory: true,
  },
  {
    id: '10',
    user: 'technomobile',
    userImage: 'https://randomuser.me/api/portraits/women/46.jpg',
    hasNewStory: true,
  },
];

const HomeScreen = ({ navigation }) => {
  const [likedPosts, setLikedPosts] = useState({});
  const [savedPosts, setSavedPosts] = useState({});
  const [following, setFollowing] = useState({});
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [page, setPage] = useState(1);
  const [hasMoreToLoad, setHasMoreToLoad] = useState(true);

  // Show notification based on platform
  const showNotification = (message) => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    } else {
      Alert.alert('Notification', message);
    }
  };

  const handleLike = (id) => {
    setLikedPosts(prev => {
      const newState = { ...prev, [id]: !prev[id] };
      if (newState[id]) {
        showNotification('Added to your likes');
      }
      return newState;
    });
  };

  const handleSave = (id) => {
    setSavedPosts(prev => {
      const newState = { ...prev, [id]: !prev[id] };
      if (newState[id]) {
        showNotification('Saved to your collection');
      } else {
        showNotification('Removed from your collection');
      }
      return newState;
    });
  };

  const handleFollow = useCallback((userId) => {
    setFollowing(prev => {
      const newState = { ...prev, [userId]: !prev[userId] };
      if (newState[userId]) {
        showNotification(`Following ${userId}`);
      } else {
        showNotification(`Unfollowed ${userId}`);
      }
      return newState;
    });
  }, []);

  const handleViewStory = (user) => {
    showNotification(`Viewing ${user}'s story`);
  };

  const handleMessage = (user) => {
    showNotification(`Opening chat with ${user}`);
  };

  const handleAddToCart = (product) => {
    showNotification(`${product.productName} added to cart`);
    // Could also navigate to cart: navigation.navigate('Cart');
  };

  const handleViewShop = (shop) => {
    showNotification(`Viewing ${shop.name} store`);
    // Navigate to shop details screen (if it existed)
    // navigation.navigate('ShopDetails', { shop });
  };

  // Load more products when reaching the end of the list
  const loadMoreProducts = () => {
    if (loading || !hasMoreToLoad) return;
    
    setLoading(true);
    
    // Simulate network request
    setTimeout(() => {
      if (page === 1) {
        // Add MORE_PRODUCTS on first load more
        setProducts(prevProducts => [...prevProducts, ...MORE_PRODUCTS]);
        setPage(2);
      } else if (page === 2) {
        // Random items from both lists for second page
        const randomProducts = [...INITIAL_PRODUCTS, ...MORE_PRODUCTS]
          .sort(() => 0.5 - Math.random())
          .slice(0, 6)
          .map(product => ({
            ...product,
            id: `random-${Math.random().toString(36).substring(7)}`,
          }));
        
        setProducts(prevProducts => [...prevProducts, ...randomProducts]);
        setPage(3);
      } else {
        // No more products after page 3
        setHasMoreToLoad(false);
      }
      
      setLoading(false);
    }, 1500);
  };

  // Pull-to-refresh functionality
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    
    // Simulate refresh with delay
    setTimeout(() => {
      // Shuffle existing products for a refreshed feed
      const shuffledProducts = [...INITIAL_PRODUCTS]
        .sort(() => 0.5 - Math.random());
      
      setProducts(shuffledProducts);
      setPage(1);
      setHasMoreToLoad(true);
      setRefreshing(false);
      
      showNotification('Feed refreshed');
    }, 1500);
  }, []);

  // Render shop item for the horizontal shop list
  const renderShopItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.shopItem}
      onPress={() => handleViewShop(item)}
      activeOpacity={0.8}
    >
      <Image source={{ uri: item.image }} style={styles.shopImage} />
      <View style={styles.shopOverlay}>
        <Text style={styles.shopName}>{item.name}</Text>
        <View style={styles.shopStats}>
          <Text style={styles.shopFollowers}>{item.followers} followers</Text>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={14} color="#FFD700" />
            <Text style={styles.shopRating}>{item.rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderStoryItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.storyContainer}
      onPress={() => handleViewStory(item.user)}
      activeOpacity={0.8}
    >
      <View style={styles.storyImageContainer}>
        {item.hasNewStory ? (
          <View
            style={styles.storyRing}
          >
            <Image source={{ uri: item.userImage }} style={styles.storyImage} />
          </View>
        ) : (
          <View style={styles.storyRingInactive}>
            <Image source={{ uri: item.userImage }} style={styles.storyImage} />
          </View>
        )}
      </View>
      <Text style={styles.storyUsername} numberOfLines={1}>
        {item.user}
      </Text>
    </TouchableOpacity>
  );

  const renderItem = ({ item }) => {
    const isLiked = likedPosts[item.id] || false;
    const isSaved = savedPosts[item.id] || false;
    const isFollowing = following[item.user] || false;

    return (
      <View style={styles.postContainer}>
        {/* User info header */}
        <View style={styles.postHeader}>
          <TouchableOpacity 
            style={styles.userInfo}
            onPress={() => navigation.navigate('Profile')}
          >
            <Image source={{ uri: item.userImage }} style={styles.userImage} />
            <Text style={styles.username}>{item.user}</Text>
          </TouchableOpacity>
          <View style={styles.headerActions}>
            {!isFollowing && (
              <TouchableOpacity 
                style={styles.followButton}
                onPress={() => handleFollow(item.user)}
              >
                <Text style={styles.followButtonText}>Follow</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity style={styles.moreOptions}>
              <Ionicons name="ellipsis-horizontal" size={20} color="#000" />
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Product image */}
        <TouchableOpacity 
          activeOpacity={0.9}
          onPress={() => navigation.navigate('ProductDetails', { product: item })}
        >
          <Image source={{ uri: item.image }} style={styles.productImage} />
        </TouchableOpacity>
        
        {/* Action buttons */}
        <View style={styles.actionButtons}>
          <View style={styles.leftActions}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => handleLike(item.id)}
            >
              <Ionicons 
                name={isLiked ? "heart" : "heart-outline"} 
                size={24} 
                color={isLiked ? "#E1306C" : "#000"} 
              />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => handleMessage(item.user)}
            >
              <Ionicons name="chatbubble-outline" size={22} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => handleAddToCart(item)}
            >
              <Ionicons name="cart-outline" size={24} color="#000" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => handleSave(item.id)}
          >
            <Ionicons 
              name={isSaved ? "bookmark" : "bookmark-outline"} 
              size={22} 
              color={isSaved ? "#E1306C" : "#000"} 
            />
          </TouchableOpacity>
        </View>
        
        {/* Like count */}
        <Text style={styles.likes}>
          {isLiked ? item.likes + 1 : item.likes} likes
        </Text>
        
        {/* Product details */}
        <View style={styles.captionContainer}>
          <Text style={styles.username}>{item.user}</Text>
          <Text style={styles.caption}>
            <Text style={styles.productName}>{item.productName}</Text> - {item.price}
          </Text>
        </View>
        
        <Text style={styles.description}>{item.description}</Text>

        {/* Shop now button */}
        <TouchableOpacity 
          style={styles.shopButton}
          onPress={() => navigation.navigate('ProductDetails', { product: item })}
        >
          <View
            style={styles.shopButtonGradient}
          >
            <Text style={styles.shopButtonText}>Shop Now</Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  // Footer loader for infinite scrolling
  const renderFooter = () => {
    if (!loading) return null;
    
    return (
      <View style={styles.loaderFooter}>
        <ActivityIndicator size="large" color="#E1306C" />
        <Text style={styles.loadingText}>Loading more products...</Text>
      </View>
    );
  };

  // Header component with stories and shops
  const ListHeaderComponent = () => (
    <>
      {/* Stories */}
      <View style={styles.storiesContainer}>
        <FlatList
          data={STORIES}
          renderItem={renderStoryItem}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.storiesList}
        />
      </View>
      
      {/* Featured Shops Section */}
      <View style={styles.shopsSectionContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Shops</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>
        
        <FlatList
          data={SHOPS}
          renderItem={renderShopItem}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.shopsList}
        />
      </View>
      
      {/* Products Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Popular Products</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Search')}>
          <Text style={styles.seeAllText}>Explore More</Text>
        </TouchableOpacity>
      </View>
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      
      {/* App header with logo */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>InstaShop</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity 
            style={styles.headerIcon}
            onPress={() => navigation.navigate('Notifications')}
          >
            <Ionicons name="heart-outline" size={24} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.headerIcon}
            onPress={() => navigation.navigate('Messages')}
          >
            <Ionicons name="paper-plane-outline" size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </View>
      
      {/* Product Feed with infinite scrolling */}
      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.feedContainer}
        onEndReached={loadMoreProducts}
        onEndReachedThreshold={0.5}
        ListHeaderComponent={ListHeaderComponent}
        ListFooterComponent={renderFooter}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#E1306C']}
            tintColor="#E1306C"
          />
        }
      />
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
    height: 50,
    borderBottomWidth: 0.5,
    borderBottomColor: '#DADADA',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    fontStyle: 'italic',
    color: '#E1306C',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  headerIcon: {
    marginLeft: 20,
    padding: 5,
  },
  storiesContainer: {
    height: 98,
    borderBottomWidth: 0.5,
    borderBottomColor: '#DADADA',
  },
  storiesList: {
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  storyContainer: {
    alignItems: 'center',
    marginHorizontal: 8,
    width: 68,
  },
  storyImageContainer: {
    marginBottom: 5,
  },
  storyRing: {
    width: 64,
    height: 64,
    borderRadius: 32,
    padding: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E1306C',
  },
  storyRingInactive: {
    width: 64,
    height: 64,
    borderRadius: 32,
    padding: 2,
    borderWidth: 1,
    borderColor: '#DADADA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: 'white',
  },
  storyUsername: {
    fontSize: 11,
    textAlign: 'center',
    width: '100%',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  seeAllText: {
    color: '#E1306C',
    fontSize: 14,
    fontWeight: '500',
  },
  shopsSectionContainer: {
    paddingBottom: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#DADADA',
  },
  shopsList: {
    paddingHorizontal: 15,
    paddingBottom: 10,
  },
  shopItem: {
    width: 150,
    height: 200,
    borderRadius: 10,
    marginRight: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  shopImage: {
    width: '100%',
    height: '100%',
  },
  shopOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 10,
  },
  shopName: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 4,
  },
  shopStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shopFollowers: {
    color: 'white',
    fontSize: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shopRating: {
    color: 'white',
    fontSize: 12,
    marginLeft: 3,
  },
  feedContainer: {
    paddingBottom: 20,
  },
  postContainer: {
    marginBottom: 20,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  username: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  followButton: {
    backgroundColor: '#E1306C',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 5,
    marginRight: 10,
  },
  followButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  moreOptions: {
    padding: 5,
  },
  productImage: {
    width: width,
    height: width * 0.8,
    resizeMode: 'cover',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  leftActions: {
    flexDirection: 'row',
  },
  actionButton: {
    marginRight: 15,
  },
  likes: {
    fontWeight: 'bold',
    paddingHorizontal: 15,
    marginBottom: 5,
    fontSize: 14,
  },
  captionContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginBottom: 5,
  },
  caption: {
    flex: 1,
    marginLeft: 5,
    fontSize: 14,
  },
  productName: {
    fontWeight: 'bold',
  },
  description: {
    paddingHorizontal: 15,
    color: '#666',
    marginBottom: 12,
    fontSize: 14,
    lineHeight: 18,
  },
  shopButton: {
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 5,
    overflow: 'hidden',
  },
  shopButtonGradient: {
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#E1306C',
  },
  shopButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  loaderFooter: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
  },
});

export default HomeScreen; 