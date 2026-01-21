import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Platform,
  KeyboardAvoidingView,
  Alert,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const categories = [
  'Fashion', 'Electronics', 'Home', 'Beauty', 'Sports', 'Toys', 'Books', 'Other'
];

const AddProductScreen = ({ navigation }) => {
  const [productData, setProductData] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
  });
  const [images, setImages] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleInputChange = (field, value) => {
    setProductData({
      ...productData,
      [field]: value,
    });
  };

  const handleAddImage = () => {
    // In a real app, this would open image picker
    // For now, just add a placeholder image
    const newImages = [...images];
    if (newImages.length < 5) {
      newImages.push('https://via.placeholder.com/150');
      setImages(newImages);
    } else {
      Alert.alert('Maximum 5 images allowed');
    }
  };

  const handleRemoveImage = (index) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages);
  };

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    handleInputChange('category', category);
  };

  const handleSubmit = () => {
    // Validate form
    if (!productData.name || !productData.price || !productData.description || !selectedCategory || images.length === 0) {
      Alert.alert('Please fill all fields and add at least one image');
      return;
    }

    // In a real app, this would upload the product to the server
    Alert.alert(
      'Success',
      'Product added successfully!',
      [{ text: 'OK', onPress: () => navigation.navigate('Home') }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Add New Product</Text>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Image Upload Section */}
          <View style={styles.imageSection}>
            <Text style={styles.sectionTitle}>Product Images</Text>
            <View style={styles.imagesContainer}>
              {images.map((image, index) => (
                <View key={index} style={styles.imageContainer}>
                  <Image source={{ uri: image }} style={styles.productImage} />
                  <TouchableOpacity
                    style={styles.removeImageButton}
                    onPress={() => handleRemoveImage(index)}
                  >
                    <Ionicons name="close-circle" size={22} color="#E1306C" />
                  </TouchableOpacity>
                </View>
              ))}
              {images.length < 3 && (
                <TouchableOpacity style={styles.addImageButton} onPress={handleAddImage}>
                  <Ionicons name="add" size={32} color="#ccc" />
                  <Text style={styles.addImageText}>Add Image</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Product Details */}
          <View style={styles.formSection}>
            <Text style={styles.sectionTitle}>Product Details</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Product Name*</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter product name"
                value={productData.name}
                onChangeText={(value) => handleInputChange('name', value)}
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Price*</Text>
              <View style={styles.priceInputContainer}>
                <Text style={styles.currencySymbol}>$</Text>
                <TextInput
                  style={styles.priceInput}
                  placeholder="0.00"
                  keyboardType="numeric"
                  value={productData.price}
                  onChangeText={(value) => handleInputChange('price', value)}
                />
              </View>
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Category*</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoriesContainer}
              >
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.categoryChip,
                      selectedCategory === category && styles.selectedCategory
                    ]}
                    onPress={() => handleSelectCategory(category)}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        selectedCategory === category && styles.selectedCategoryText
                      ]}
                    >
                      {category}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Description*</Text>
              <TextInput
                style={styles.textArea}
                placeholder="Describe your product"
                multiline
                numberOfLines={4}
                value={productData.description}
                onChangeText={(value) => handleInputChange('description', value)}
              />
            </View>
          </View>
          
          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleSubmit}
          >
            <LinearGradient
              colors={['#E1306C', '#F77737']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.submitButton}
            >
              <Text style={styles.submitButtonText}>Add Product</Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <View style={styles.bottomPadding} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFEF',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  imageSection: {
    padding: 15,
  },
  formSection: {
    padding: 15,
    borderTopWidth: 8,
    borderTopColor: '#f7f7f7',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  imagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -5,
  },
  imageContainer: {
    width: '33.33%',
    padding: 5,
    position: 'relative',
  },
  productImage: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 8,
  },
  removeImageButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'white',
    borderRadius: 12,
  },
  addImageButton: {
    width: '33.33%',
    aspectRatio: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderStyle: 'dashed',
    borderRadius: 8,
    margin: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addImageText: {
    color: '#999',
    marginTop: 5,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  priceInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
  },
  currencySymbol: {
    paddingHorizontal: 12,
    fontSize: 18,
    color: '#666',
  },
  priceInput: {
    flex: 1,
    padding: 12,
    fontSize: 16,
  },
  categoriesContainer: {
    flexDirection: 'row',
    paddingVertical: 5,
  },
  categoryChip: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f2f2f2',
    marginRight: 10,
  },
  categoryText: {
    fontSize: 14,
    color: '#666',
  },
  selectedCategory: {
    backgroundColor: '#E1306C',
  },
  selectedCategoryText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    height: 100,
    textAlignVertical: 'top',
    backgroundColor: '#f9f9f9',
  },
  submitButton: {
    marginHorizontal: 15,
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bottomPadding: {
    height: 80,
  },
});

export default AddProductScreen; 