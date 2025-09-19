import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
 
const CartItem = ({ name, description, price, quantity, onIncrement, onDecrement, image }) => {
  const [activeButton, setActiveButton] = useState(null);
 
  const handleButtonPress = (buttonType) => {
    setActiveButton(buttonType);
  };
 
  return (
    <View style={styles.itemContainer}>
      <Image source={image} style={styles.image} />
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{name}</Text>
        <Text style={styles.itemDescription}>{description}</Text>
        <Text style={styles.itemPrice}>{price} USD</Text>
      </View>
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          onPress={() => handleButtonPress('remove')}
          style={[styles.removeButton, activeButton === 'remove' && styles.activeButton]}
        >
          <Text style={styles.removeButtonText}>×</Text>
        </TouchableOpacity>
        <View style={styles.incrementDecrementContainer}>
          <TouchableOpacity
            onPress={() => { onDecrement(); handleButtonPress('decrement'); }}
            style={[styles.button, activeButton === 'decrement' && styles.activeButton]}
          >
            <Text style={styles.buttonText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantity}>{quantity}</Text>
          <TouchableOpacity
            onPress={() => { onIncrement(); handleButtonPress('increment'); }}
            style={[styles.button, activeButton === 'increment' && styles.activeButton]}
          >
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
 
const CartScreen = ({ navigation }) => {
  const [quantities, setQuantities] = useState({ pizza: "00", salad: "00" });
 
  const increment = (item) => {
    setQuantities((prev) => {
      const newQuantity = (parseInt(prev[item] ?? 0) + 1).toString().padStart(2, '0');
      return { ...prev, [item]: newQuantity };
    });
  };
 
  const decrement = (item) => {
    setQuantities((prev) => {
      const newQuantity = Math.max(0, parseInt(prev[item] ?? 0) - 1).toString().padStart(2, '0');
      return { ...prev, [item]: newQuantity };
    });
  };
 
  return (
    <ScrollView style={styles.container} >
      <View style={styles.header}>
        <TouchableOpacity style={[styles.backButton,styles.shadow]} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>{'<'} </Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>Cart</Text>
      </View>
 
      <CartItem
        name="Red n hot pizza"
        description="Spicy chicken, beef"
        price="15.30"
quantity={quantities.pizza}
        onIncrement={() => increment('pizza')}
        onDecrement={() => decrement('pizza')}
        image={require('../image/redpizza.jpg')}
      />
      <CartItem
        name="Greek salad"
        description="with baked salmon"
        price="12.00"
        quantity={quantities.salad}
        onIncrement={() => increment('salad')}
        onDecrement={() => decrement('salad')}
        image={require('../image/salad.jpg')}
      />
 
      <View style={[styles.promoCodeContainer]}>
        <TextInput placeholder="Promo Code" style={[styles.promoCodeInput]} />
        <TouchableOpacity style={styles.applyButton}>
          <Text style={styles.applyButtonText}>Apply</Text>
        </TouchableOpacity>
      </View>
 
      <View style={styles.summaryContainer}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>Subtotal</Text>
          <Text style={styles.summary1Text}>$27.30 </Text>
          <Text style={styles.usdText}>USD</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>Tax and Fees</Text>
          
          <Text style={styles.summary2Text}>$5.30 </Text>
          
          <Text style={styles.usdText}> USD</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>Delivery</Text>
          <Text style={styles.summary1Text}>$1.00 </Text>
          <Text style={styles.usdText}>USD</Text>

        </View>
        <View style={styles.separator} />
        <View style={styles.totalRow}>
          <Text style={styles.totalText}>Total (2 items)</Text>
        
          <Text style={styles.total1Text}>$33.60 </Text>
          <Text style={styles.usd1Text}> USD</Text>
        </View>
      </View>
 
      <TouchableOpacity style={[styles.checkoutButton,styles.shadow]} onPress={() =>  navigation.navigate('Review')} >
        <Text style={[styles.checkoutButtonText,styles.shadow]}>CHECKOUT</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 10,
    marginRight: 15,
    marginLeft:16,
    top:10,
  },
  backButtonText: {
    fontSize: 19,
    color: '#000',
    marginLeft: 10,
  },
  headerText: {
    fontSize: 24,
  left:100,
  fontFamily:'SofiaProBold',
  color:'#000',
   top:10,
  },
  itemContainer: {
    flexDirection: 'row',
    marginVertical: 8,
    alignItems: 'center',
    marginLeft: 16,
    top:10,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 13,
  },
  itemDetails: {
    marginLeft: 20,
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontFamily:'SofiaProBold',
  color:'#000'
    
  },
  itemDescription: {
    fontSize: 14,
    color: '#gray',
    fontFamily:'SofiaProBold',
  
  },
  itemPrice: {
    fontSize: 16,
   color:'#ff6c47',
    marginVertical: 4,
      fontFamily:'SofiaProBold',
  },
  buttonsContainer: {
    alignItems: 'flex-end',
    flex: 1,
  },
  removeButton: {
    padding: 8,
  },
  removeButtonText: {
    fontSize: 19,
    color:'#ff6c47',
  },
  activeButton: {
    backgroundColor: '#ff6c47',
    color:'#fff',
  },
  incrementDecrementContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  
  },
  button: {
    padding: 8,
    borderRadius: 23,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#FF6c47',
    backgroundColor: '#fff',
    height:30,
    width:30,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff6c47',
    marginTop: -4,
  },
  quantity: {
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 8,
  },
  promoCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 30,
   marginHorizontal:170,
    position: 'relative',
    borderRadius: 70,
    marginTop:40,
    marginLeft:16,
    width:'94%',
    

    
   
  },
  promoCodeInput: {
    flex: 1,
    borderWidth: 0.5,
    borderColor: '#ccc',
    borderRadius: 40,
    padding: 14,
  },
  applyButton: {
    position: 'absolute',
    right: 4,
    backgroundColor: '#ff6c47',
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 30,
  },
  applyButtonText: {
    color: '#fff',
  },
  summaryContainer: {
    marginVertical: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
    marginRight:14,
    marginHorizontal:15,
  },
  summaryText: {
    fontSize: 16,
    color:'#000',
     fontFamily:'SofiaProBold',
  },
    usdText: {
        marginTop:4,
    fontSize: 13,
  
     fontFamily:'SofiaProMedium',
  },
   summary1Text: {
    fontSize: 19,
    color:'#000',
     fontFamily:'SofiaProBold',
     marginRight:-200,
  },
   summary2Text: {
    fontSize: 19,
    color:'#000',
     fontFamily:'SofiaProBold',
     marginRight:-180,
  },
  separator: {
    height: 0.5,
    backgroundColor: '#ccc',
    marginVertical: 5,
    marginHorizontal:8,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
    marginLeft:17,
    
  },
  totalText: {
    fontSize: 19,
    
        color:'#000',
     fontFamily:'SofiaProBold',
  },
   total1Text: {
    fontSize: 19,
    marginRight:-130,
        color:'#000',
     fontFamily:'SofiaProBold',
  },
   twoitemsText: {
    fontSize: 16,
    marginLeft:-70,
     fontFamily:'SofiaProBold',
     top:3,
  },
     usd1Text: {
        marginTop:4,
    fontSize: 13,
  
     fontFamily:'SofiaProMedium',
     marginRight:10,
  },
  checkoutButton: {
    backgroundColor: '#FF6c47',
    padding: 16,
    borderRadius: 30,
    alignItems: 'center',
  marginTop:140,
  width:'70%',
  left:60,
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 18,
     fontFamily:'SofiaProBold',
    
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 4,
  },
});
 
export default CartScreen;



