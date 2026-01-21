import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  FlatList,
  Image,
  Animated,
  StatusBar,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ALL_PRODUCTS } from '../data/products';

const { width, height } = Dimensions.get('window');
const ITEM_HEIGHT = height - 130; // Adjust for tab bar and status bar

// Function to convert product data to reel format
const convertProductToReel = (product, index) => {
  return {
    id: `reel-${product.id}`,
    user: product.user,
    userImage: product.userImage,
    video: product.image, // Using product image as video placeholder
    description: `${product.description} #shopping #trendy #${product.category.toLowerCase()}`,
    likes: product.likes * 3, // Simulate more engagement on reels
    product: {
      id: product.id,
      name: product.productName,
      price: product.price,
      image: product.image,
    },
    category: product.category,
    rating: product.rating,
  };
};

// Initial batch of reels generated from products
const initialReels = ALL_PRODUCTS.slice(0, 5).map(convertProductToReel);

const ReelsScreen = ({ navigation }) => {
  const [reels, setReels] = useState(initialReels);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [liked, setLiked] = useState({});
  const [saved, setSaved] = useState({});
  const [followed, setFollowed] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [hasMoreReels, setHasMoreReels] = useState(true);
  
  // Animation values
  const scrollY = useRef(new Animated.Value(0)).current;
  const productAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const spinValue = useRef(new Animated.Value(0)).current;
  
  // For spin animation
  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  // Load more reels when reaching the end
  const loadMoreReels = () => {
    if (isLoading || !hasMoreReels) return;
    
    setIsLoading(true);
    
    // Simulate network delay
    setTimeout(() => {
      // Get random products to convert to reels
      const randomProducts = [...ALL_PRODUCTS]
        .sort(() => 0.5 - Math.random())
        .slice(0, 5)
        .map((product, index) => ({
          ...convertProductToReel(product, index),
          id: `reel-${product.id}-${Date.now()}-${Math.random().toString(36).substring(7)}`, // Ensure unique IDs
        }));
      
      setReels(prevReels => [...prevReels, ...randomProducts]);
      setIsLoading(false);
      
      // If we've loaded all products multiple times, eventually stop
      if (reels.length > ALL_PRODUCTS.length * 3) {
        setHasMoreReels(false);
      }
    }, 1500);
  };

  // Handle user actions
  const handleLike = (id) => {
    setLiked(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
    
    // Animate heart
    Animated.sequence([
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true
      }),
      Animated.timing(spinValue, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true
      })
    ]).start();
  };

  const handleSave = (id) => {
    setSaved(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
    
    // Animate save indicator
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.5,
        duration: 300,
        useNativeDriver: true
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true
      })
    ]).start();
  };
  
  const handleFollow = (user) => {
    setFollowed(prev => ({
      ...prev,
      [user]: !prev[user]
    }));
  };

  // Track visible items
  const handleViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
      
      // Animate product info when changing reels
      Animated.sequence([
        Animated.timing(productAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true
        }),
        Animated.timing(productAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
          delay: 5000 // Keep expanded for 5 seconds
        })
      ]).start();
    }
  }).current;

  // Render each reel item
  const renderItem = ({ item, index }) => {
    const isLiked = liked[item.id] || false;
    const isSaved = saved[item.id] || false;
    const isFollowing = followed[item.user] || false;
    
    // Animation for product container
    const productTranslateY = productAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [50, 0]
    });
    
    // Animation for the background based on scroll
    const opacity = scrollY.interpolate({
      inputRange: [
        (index - 1) * ITEM_HEIGHT,
        index * ITEM_HEIGHT,
        (index + 1) * ITEM_HEIGHT
      ],
      outputRange: [0.5, 1, 0.5],
      extrapolate: 'clamp'
    });

    return (
      <Animated.View style={[styles.reelContainer, { opacity }]}>
        <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
        
        {/* Video content (using image as placeholder) */}
        <Image
          source={{ uri: item.video }}
          style={styles.video}
          resizeMode="cover"
        />
        
        {/* Gradient overlay for better text readability */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.8)']}
          style={styles.gradient}
          locations={[0.5, 0.8, 1]}
        />

        {/* Right side action buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleLike(item.id)}
          >
            <Animated.View style={{ transform: [{ rotate: isLiked ? spin : '0deg' }] }}>
              <Ionicons
                name={isLiked ? 'heart' : 'heart-outline'}
                size={28}
                color={isLiked ? '#E1306C' : 'white'}
              />
            </Animated.View>
            <Text style={styles.actionText}>
              {isLiked ? item.likes + 1 : item.likes}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="chatbubble-outline" size={26} color="white" />
            <Text style={styles.actionText}>Comment</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="paper-plane-outline" size={26} color="white" />
            <Text style={styles.actionText}>Share</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleSave(item.id)}
          >
            <Animated.View style={{ opacity: fadeAnim }}>
              <Ionicons
                name={isSaved ? 'bookmark' : 'bookmark-outline'}
                size={26}
                color={isSaved ? '#FFD700' : 'white'}
              />
            </Animated.View>
            <Text style={styles.actionText}>Save</Text>
          </TouchableOpacity>
          
          {/* Category tag */}
          <View style={styles.categoryTag}>
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
        </View>

        {/* Bottom user and product info */}
        <View style={styles.infoContainer}>
          <View style={styles.userContainer}>
            <Image source={{ uri: item.userImage }} style={styles.userImage} />
            <Text style={styles.username}>{item.user}</Text>
            <TouchableOpacity 
              style={[
                styles.followButton,
                isFollowing && styles.followingButton
              ]}
              onPress={() => handleFollow(item.user)}
            >
              <Text style={[
                styles.followText,
                isFollowing && styles.followingText
              ]}>
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.description}>{item.description}</Text>

          {/* Animated product section */}
          <Animated.View 
            style={[
              styles.productContainer,
              { transform: [{ translateY: productTranslateY }] }
            ]}
          >
            <TouchableOpacity
              style={styles.productContent}
              onPress={() => navigation.navigate('ProductDetails', { product: {
                id: item.product.id,
                productName: item.product.name,
                price: item.product.price,
                image: item.product.image,
                description: item.description,
                user: item.user,
                userImage: item.userImage,
                likes: item.likes,
                rating: item.rating || 4.5,
              } })}
            >
              <Image 
                source={{ uri: item.product.image }} 
                style={styles.productImage} 
              />
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{item.product.name}</Text>
                <Text style={styles.productPrice}>{item.product.price}</Text>
              </View>
              <View style={styles.shopButton}>
                <Text style={styles.shopButtonText}>Shop Now</Text>
              </View>
            </TouchableOpacity>
          </Animated.View>
        </View>
        
        {/* Music info indicator - purely decorative */}
        <View style={styles.musicContainer}>
          <Ionicons name="musical-notes" size={14} color="white" />
          <Text style={styles.musicText}>
            {item.user} • Original Audio
          </Text>
        </View>
      </Animated.View>
    );
  };

  // End of list loading indicator
  const renderFooter = () => {
    if (!isLoading) return null;
    
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#E1306C" />
        <Text style={styles.loaderText}>Loading more reels...</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Animated.FlatList
        data={reels}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_HEIGHT}
        snapToAlignment="start"
        decelerationRate="fast"
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        onViewableItemsChanged={handleViewableItemsChanged}
        viewabilityConfig={{
          itemVisiblePercentThreshold: 50
        }}
        onEndReached={loadMoreReels}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        removeClippedSubviews={Platform.OS === 'android'} // Improve performance on Android
        initialNumToRender={3}
        maxToRenderPerBatch={3}
        windowSize={5}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  reelContainer: {
    width,
    height: ITEM_HEIGHT,
    position: 'relative',
  },
  video: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  gradient: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  actionsContainer: {
    position: 'absolute',
    right: 15,
    bottom: 200,
    alignItems: 'center',
  },
  actionButton: {
    alignItems: 'center',
    marginBottom: 20,
  },
  actionText: {
    color: 'white',
    fontSize: 12,
    marginTop: 3,
  },
  infoContainer: {
    position: 'absolute',
    left: 15,
    right: 80,
    bottom: 100,
    justifyContent: 'flex-end',
  },
  userContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  userImage: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 2,
    borderColor: 'white',
  },
  username: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 10,
    fontSize: 16,
  },
  followButton: {
    backgroundColor: '#E1306C',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 5,
    marginLeft: 10,
  },
  followingButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'white',
  },
  followText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  followingText: {
    color: 'white',
  },
  description: {
    color: 'white',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 15,
  },
  productContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  productContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productImage: {
    width: 40,
    height: 40,
    borderRadius: 5,
  },
  productInfo: {
    flex: 1,
    marginLeft: 10,
  },
  productName: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  productPrice: {
    color: '#E1306C',
    fontWeight: 'bold',
    fontSize: 14,
    marginTop: 2,
  },
  shopButton: {
    backgroundColor: '#E1306C',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  shopButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  musicContainer: {
    position: 'absolute',
    left: 15,
    bottom: 60,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  musicText: {
    color: 'white',
    fontSize: 12,
    marginLeft: 5,
  },
  loaderContainer: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loaderText: {
    color: 'white',
    marginTop: 10,
  },
  categoryTag: {
    backgroundColor: 'rgba(225, 48, 108, 0.7)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    marginTop: 10,
  },
  categoryText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
});

export default ReelsScreen; 