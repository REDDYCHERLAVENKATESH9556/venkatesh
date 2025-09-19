import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
 import { useNavigation } from '@react-navigation/native';

const TacosScreen = () => {
    const navigation = useNavigation();
  const [count, setCount] = useState(2);
  const [selectedAddon, setSelectedAddon] = useState(null);
  const [activeButton, setActiveButton] = useState(null);
  const [isAddToCartPressed, setIsAddToCartPressed] = useState(false);
 
  const handleIncrease = () => {
    setCount(count + 1);
    setActiveButton('increase');
  };
 
  const handleDecrease = () => {
    if (count > 1) {
      setCount(count - 1);
      setActiveButton('decrease');
    }
  };
 
  const handleAddonSelect = (addon) => {
    setSelectedAddon(addon);
  };
 
  const formatCount = (count) => {
    return count < 10 ? `0${count}` : count.toString();
  };
 
  return (
    <View style={styles.container}>
      <View style={styles.topImageContainer}>
        <Image source={require('../image/mcdonals.png')} style={styles.image} />
        <TouchableOpacity style={styles.likeButton}>
          <Image source={require('../image/like.png')} style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.arrowButton,styles.shadow] }   onPress={() => navigation.goBack()}>
          <Text style={styles.arrowText}>{'<'}</Text>
        </TouchableOpacity>
      </View>
 
      <Text style={styles.title}>Ground Beef Tacos</Text>
 
      <TouchableOpacity style={styles.ratingContainer} onPress={() => navigation.navigate('Comments')}>
        <Text style={styles.ratingText}> ⭐ 4.5</Text>
        <Text style={styles.bracket}>(30+)</Text>
      <Text style={styles.reviewText}>See Review</Text>
     
      </TouchableOpacity>
 
      <View style={styles.priceContainer}>
        <Text style={styles.pricee}>$</Text>
        <Text style={styles.price}>9.50</Text>
        <View style={styles.counterContainer}>
          <TouchableOpacity
            onPress={handleDecrease}
            style={[
              styles.counterButton,
              activeButton === 'decrease' && styles.counterButtonPressed,
              activeButton !== 'decrease' && styles.counterButtonBorder,
            ]}
          >
            <Text style={[styles.counterText, activeButton === 'decrease' && styles.counterTextPressed]}>-</Text>
          </TouchableOpacity>
          <Text style={styles.count}>{formatCount(count)}</Text>
          <TouchableOpacity
            onPress={handleIncrease}
            style={[
              styles.counterButton,
              activeButton === 'increase' && styles.counterButtonPressed,
              activeButton !== 'increase' && styles.counterButtonBorder,
            ]}
          >
            <Text style={[styles.counterText, activeButton === 'increase' && styles.counterTextPressed]}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
 
      <Text style={styles.description}>
        Brown the beef better. Lean ground beef I like{'\n'}
        to use 85% lean angus. Garlic use fresh{'\n'}
        chopped. Spices chili powder, cumin, onion{'\n'}
        powder.
      </Text>
             <Text style={styles.addonTitle}>Choice of Add On</Text>
      <View style={styles.addonContainer}>
        <TouchableOpacity onPress={() => handleAddonSelect('pepper')} style={styles.addonOption}>
          <Image source={require('../image/pepper.png')} style={styles.addonImage} />
          <Text style={styles.addonText}>Pepper Julienned</Text>
          <Text style={styles.addonPrice}>+$2.30</Text>
          <View style={[styles.circle, selectedAddon === 'pepper' && styles.selectedCircle]}>
            {selectedAddon === 'pepper' && <View style={styles.innerCircle} />}
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleAddonSelect('spinach')} style={styles.addonOption}>
          <Image source={require('../image/spinach.png')} style={styles.addonImage} />
          <Text style={styles.addonText}>Baby Spinach</Text>
          <Text style={styles.addonPrice}>+$4.70</Text>
          <View style={[styles.circle, selectedAddon === 'spinach' && styles.selectedCircle]}>
            {selectedAddon === 'spinach' && <View style={styles.innerCircle} />}
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleAddonSelect('mushroom')} style={styles.addonOption}>
          <Image source={require('../image/masroom.png')} style={styles.addonImage} />
          <Text style={styles.addonText}>Mushroom</Text>
          <Text style={styles.addonPrice}>+$2.50</Text>
          <View style={[styles.circle, selectedAddon === 'mushroom' && styles.selectedCircle]}>
            {selectedAddon === 'mushroom' && <View style={styles.innerCircle} />}
          </View>
        </TouchableOpacity>
      </View>
 
      <TouchableOpacity  onPress={() => navigation.navigate('Cart')}style={[styles.addToCartButton,styles.shadow]}>
      <View style={styles.addToCartButtonIconWrapper}>
        <Image source={require('../image/cart.png')} style={styles.cartIcon} /></View>
        <Text style={styles.addToCartText}>ADD TO CART</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  topImageContainer: {
    position: 'relative',
  },
  image: {
    width: '95%',
    height: 180,
    borderRadius: 15,
    left: 10,
  },
  likeButton: {
    position: 'absolute',
    right: 5,
    top: 2,
    padding: 10,
  },
  arrowButton: {
    position: 'absolute',
    left: 18,
    top: 11,
    paddingHorizontal: 14,
    backgroundColor: 'white',
    padding: 7,
    borderRadius: 10,
  },
  arrowText: {
    fontSize: 20,
     color: '#000',
   
  },
  icon: {
    width: 50,
    height: 45,
  },
  title: {
    fontSize: 24,
    fontFamily: 'SofiaProBold',
    marginTop: 16,
    color: '#000',
     marginLeft: 9,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  ratingText: {
    marginLeft: 4,
    fontFamily: 'SofiaProBold',
    color: '#000',
    fontSize: 16,
  },
  bracket: {
   fontSize: 11,
    color: '#gray',
    marginLeft: 5,
  },
  reviewText: {
    marginLeft: 8,
    textDecorationLine: 'underline',
    fontFamily: 'SofiaProBold',
    color: '#ff6c47',
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 8,
  },
  price: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#ff6c47',
     left: -75,
  },
  pricee: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ff6c47',
    left: 19,
    height: 20,
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  counterButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    marginHorizontal: 5,
    marginRight:8,
  },
  counterButtonPressed: {
    backgroundColor: '#ff6c47',
  },
  counterButtonBorder: {
    borderWidth: 1,
    borderColor: '#ff6c47',
  },
  counterText: {
    fontSize: 25,
    color: '#ff6c47',
  },
  counterTextPressed: {
    color: '#fff',
  },
  count: {
    fontSize: 19,
    color:'#000',
  },
  description: {
   
    fontFamily: 'SofiaProMedium',
    lineHeight: 25,
    color: 'gray',
    left: 9,
    marginHorizontal:8,
    textAlign:'justify',
  
     fontSize: 17,
  },
  addonTitle: {
    fontSize: 19,
    fontFamily: 'SofiaProBold',
    marginVertical: 8,
    color:'#000',
     left: 16,
  },
  addonContainer: {
    marginBottom: 16,
  },
  addonOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  addonImage: {
    width: 40,
    height: 40,
     left: 16,

  },
  addonText: {
    flex: 1,
    marginLeft: 8,
     fontFamily: 'SofiaProBold',
      color:'#000',
      left: 16,
  },
  addonPrice: {
    marginRight: 12,
    color:'#000',
  },
  circle: {
    width: 20,
    height: 23,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  selectedCircle: {
    borderColor: '#ff6c4f',
  },
  innerCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
backgroundColor: '#ff6c4f',
  },
  addToCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ff6c4f',
    padding: 12,
    borderRadius: 30,
    marginHorizontal:100,
    marginTop:30,
    
  },
   addToCartButtonIconWrapper: {
    backgroundColor: 'white',
    borderRadius: 50,
    padding: 8,
    marginRight: 8,
    left:-10,
  },
  cartIcon: {
    width: 20,
    height: 20,
    
    
  },
  addToCartText: {
    color: 'white',
    fontFamily: 'SofiaProBold',
    fontSize: 15,
    
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 4,
  },
});
 
export default TacosScreen;