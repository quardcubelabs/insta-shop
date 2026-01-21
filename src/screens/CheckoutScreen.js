import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CheckoutScreen = ({ navigation }) => {
  const [paymentMethod, setPaymentMethod] = useState('credit');
  const [deliveryOption, setDeliveryOption] = useState('standard');
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const handleInputChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const placeOrder = () => {
    // In a real app, you would validate inputs and process the order
    // For now, just show a success message
    Alert.alert(
      "Order Placed",
      "Your order has been successfully placed! Check your email for confirmation.",
      [
        { 
          text: "OK", 
          onPress: () => navigation.navigate('Home') 
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Shipping Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shipping Information</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              value={formData.name}
              onChangeText={(value) => handleInputChange('name', value)}
            />
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Address</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your street address"
              value={formData.address}
              onChangeText={(value) => handleInputChange('address', value)}
            />
          </View>
          
          <View style={styles.rowInputs}>
            <View style={[styles.inputGroup, { flex: 2, marginRight: 10 }]}>
              <Text style={styles.label}>City</Text>
              <TextInput
                style={styles.input}
                placeholder="City"
                value={formData.city}
                onChangeText={(value) => handleInputChange('city', value)}
              />
            </View>
            
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Zip Code</Text>
              <TextInput
                style={styles.input}
                placeholder="Zip Code"
                value={formData.zipCode}
                onChangeText={(value) => handleInputChange('zipCode', value)}
                keyboardType="numeric"
              />
            </View>
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Country</Text>
            <TextInput
              style={styles.input}
              placeholder="Country"
              value={formData.country}
              onChangeText={(value) => handleInputChange('country', value)}
            />
          </View>
        </View>
        
        {/* Delivery Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Options</Text>
          
          <TouchableOpacity 
            style={[
              styles.optionItem,
              deliveryOption === 'standard' && styles.selectedOption
            ]}
            onPress={() => setDeliveryOption('standard')}
          >
            <View style={styles.optionContent}>
              <View style={styles.optionInfo}>
                <Text style={styles.optionTitle}>Standard Delivery</Text>
                <Text style={styles.optionSubtitle}>3-5 Business Days</Text>
              </View>
              <Text style={styles.optionPrice}>$5.99</Text>
            </View>
            {deliveryOption === 'standard' && (
              <Ionicons name="checkmark-circle" size={22} color="#E1306C" style={styles.checkIcon} />
            )}
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[
              styles.optionItem,
              deliveryOption === 'express' && styles.selectedOption
            ]}
            onPress={() => setDeliveryOption('express')}
          >
            <View style={styles.optionContent}>
              <View style={styles.optionInfo}>
                <Text style={styles.optionTitle}>Express Delivery</Text>
                <Text style={styles.optionSubtitle}>1-2 Business Days</Text>
              </View>
              <Text style={styles.optionPrice}>$12.99</Text>
            </View>
            {deliveryOption === 'express' && (
              <Ionicons name="checkmark-circle" size={22} color="#E1306C" style={styles.checkIcon} />
            )}
          </TouchableOpacity>
        </View>
        
        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          
          <View style={styles.paymentOptions}>
            <TouchableOpacity 
              style={[
                styles.paymentOption,
                paymentMethod === 'credit' && styles.selectedPayment
              ]}
              onPress={() => setPaymentMethod('credit')}
            >
              <Ionicons name="card-outline" size={24} color={paymentMethod === 'credit' ? '#E1306C' : '#666'} />
              <Text style={styles.paymentLabel}>Credit Card</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[
                styles.paymentOption,
                paymentMethod === 'paypal' && styles.selectedPayment
              ]}
              onPress={() => setPaymentMethod('paypal')}
            >
              <Ionicons name="logo-paypal" size={24} color={paymentMethod === 'paypal' ? '#E1306C' : '#666'} />
              <Text style={styles.paymentLabel}>PayPal</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[
                styles.paymentOption,
                paymentMethod === 'apple' && styles.selectedPayment
              ]}
              onPress={() => setPaymentMethod('apple')}
            >
              <Ionicons name="logo-apple" size={24} color={paymentMethod === 'apple' ? '#E1306C' : '#666'} />
              <Text style={styles.paymentLabel}>Apple Pay</Text>
            </TouchableOpacity>
          </View>
          
          {/* Credit Card Form */}
          {paymentMethod === 'credit' && (
            <View style={styles.cardForm}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Card Number</Text>
                <TextInput
                  style={styles.input}
                  placeholder="XXXX XXXX XXXX XXXX"
                  value={formData.cardNumber}
                  onChangeText={(value) => handleInputChange('cardNumber', value)}
                  keyboardType="numeric"
                />
              </View>
              
              <View style={styles.rowInputs}>
                <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                  <Text style={styles.label}>Expiry Date</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="MM/YY"
                    value={formData.expiryDate}
                    onChangeText={(value) => handleInputChange('expiryDate', value)}
                  />
                </View>
                
                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={styles.label}>CVV</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="XXX"
                    value={formData.cvv}
                    onChangeText={(value) => handleInputChange('cvv', value)}
                    keyboardType="numeric"
                    secureTextEntry
                  />
                </View>
              </View>
            </View>
          )}
        </View>
        
        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>$309.97</Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Shipping</Text>
            <Text style={styles.summaryValue}>
              {deliveryOption === 'standard' ? '$5.99' : '$12.99'}
            </Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax</Text>
            <Text style={styles.summaryValue}>$25.00</Text>
          </View>
          
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>
              ${(309.97 + (deliveryOption === 'standard' ? 5.99 : 12.99) + 25.00).toFixed(2)}
            </Text>
          </View>
        </View>
        
        {/* Place Order Button */}
        <TouchableOpacity 
          style={styles.placeOrderButton}
          onPress={placeOrder}
        >
          <Text style={styles.placeOrderText}>Place Order</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  section: {
    padding: 15,
    borderBottomWidth: 10,
    borderBottomColor: '#f7f7f7',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
  },
  rowInputs: {
    flexDirection: 'row',
  },
  optionItem: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 15,
    marginBottom: 10,
  },
  selectedOption: {
    borderColor: '#E1306C',
    backgroundColor: 'rgba(225, 48, 108, 0.05)',
  },
  optionContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionInfo: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  optionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  optionPrice: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  paymentOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  paymentOption: {
    flex: 1,
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    marginHorizontal: 5,
  },
  selectedPayment: {
    borderColor: '#E1306C',
    backgroundColor: 'rgba(225, 48, 108, 0.05)',
  },
  paymentLabel: {
    marginTop: 5,
    fontSize: 12,
  },
  cardForm: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 15,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    marginTop: 5,
    paddingTop: 15,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E1306C',
  },
  placeOrderButton: {
    backgroundColor: '#E1306C',
    padding: 18,
    borderRadius: 5,
    margin: 15,
    alignItems: 'center',
  },
  placeOrderText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CheckoutScreen; 