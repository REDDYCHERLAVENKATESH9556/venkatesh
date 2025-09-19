import React, { useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
 
const HomeScreen = () => {
   const navigation= useNavigation();
  const [selectedCategory, setSelectedCategory] = useState(null);
 
  const categories = [
    { id: '1', name: 'Burger', image: require('../image/burger.jpg') },
    { id: '2', name: 'Donut', image: require('../image/donut.jpg') },
    { id: '3', name: 'Pizza', image: require('../image/pizza.jpg') },
    { id: '4', name: 'Mexican', image: require('../image/mexican.jpg') },
    { id: '5', name: 'Asian', image: require('../image/asian.jpg') },
  ];
 
  const featuredRestaurants = [
    { id: '1', name: "McDonald's", image: require('../image/mcdonals.png'), deliveryTime: '10-15 mins', rating: '4.5', reviewCount: '25+', tags: ['BURGER', 'CHICKEN', 'FAST FOOD'] },
    { id: '2', name: 'Starbucks', image: require('../image/starbucks.jpg'), deliveryTime: '15-20 mins', rating: '4.7', reviewCount: '99+', tags: ['COFFEE', 'FRIES', 'BURGER'] },
  ];
 
  const popularItems = [
    { id: '1', name: 'Burger', image: require('../image/burger.jpg'), deliveryTime: '10 mins', rating: '4.0', reviewCount: '20+', tags: ['BURGER', 'CHICKEN', 'FAST FOOD'] },
    { id: '2', name: 'Donut', image: require('../image/donut.jpg'), deliveryTime: '17 mins', rating: '3.9', reviewCount: '90+', tags: ['DONUT', 'SWEET', 'CHOCOLATES'] },
  ];
 
  const BottomNavigation = () => (
    <View style={styles.bottomNavigationContainer}>
      <TouchableOpacity>
      <Image source={require('../image/home.png')} style={styles.bottomNavigationIcon} /> 
      </TouchableOpacity>
<TouchableOpacity onPress={() =>  navigation.navigate('Delivery')}>
      <Image source={require('../image/location.png')} style={styles.bottomNavigationIcon} />
      </TouchableOpacity>
      <TouchableOpacity onPress={() =>  navigation.navigate('Cart')}>
      <Image source={require('../image/cart.png')} style={styles.bottomNavigationIcon} />
      </TouchableOpacity>
      <TouchableOpacity onPress={() =>  navigation.navigate('Favourites')}>
      <Image source={require('../image/heart.png')} style={styles.bottomNavigationIcon} />
      </TouchableOpacity>
      <TouchableOpacity onPress={() =>  navigation.navigate('Api')}>
      <Image source={require('../image/notification.png')} style={styles.bottomNavigationIcon} />
      </TouchableOpacity>
    </View>
  );
 
  const renderCategory = ({ item }) => (
    <TouchableOpacity
style={[styles.categoryOval, selectedCategory === item.id && styles.selectedCategory, styles.shadow]}
onPress={() => setSelectedCategory(item.id)}
    >
      <Image source={item.image} style={styles.categoryImage} />
<Text style={styles.restaurantName}>{item.name}</Text>
    </TouchableOpacity>
  );
 
  const renderRestaurant = ({ item }) => (
    <TouchableOpacity style={[styles.restaurantContainer,styles.shadow]} onPress={() => navigation.navigate('Tacos',{restaurant:item})}>
      <View style={styles.restaurantImageContainer}>
        <Image source={item.image} style={styles.restaurantImage} />
        <TouchableOpacity style={[styles.ratingContainer]}onPress={() =>  navigation.navigate('Rating')}>
        <Text style={styles.ratingText}>{item.rating} ⭐ <Text style={styles.reviewText}>({item.reviewCount})</Text></Text>
        </TouchableOpacity>
        <View style={styles.heartContainer}>
          <Image source={require('../image/like.png')} style={styles.heartIcon} />
        </View>
      </View>
      <View style={styles.restaurantInfo}>
<Text style={styles.restaurantName}>{item.name}</Text>
        <Image source={require('../image/greenTick.png')} style={styles.tickIcon} />
      </View>
      <View style={styles.deliveryInfoRow}>
        <Image source={require('../image/bike.png')} style={styles.deliveryIcon} />
        <Text style={styles.deliveryText}>Free delivery</Text>
        <Image source={require('../image/clock.png')} style={styles.timeIcon} />
        <Text style={styles.timeText}>{item.deliveryTime}</Text>
      </View>
      <TouchableOpacity style={styles.tagsContainer} onPress={() =>  navigation.navigate('Pizza')}>
        {item.tags.map((tag, index) => (
          <View key={index} style={styles.tagBox}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        )) }
      </TouchableOpacity>
    </TouchableOpacity>
    
  );
 
  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={[styles.header,styles.shadow]}>
          <TouchableOpacity onPress={() =>  navigation.navigate('Drawer')}>
            <Image source={require('../image/menus.png')} style={[styles.menuIcon,styles.shadow]} />
          </TouchableOpacity>
          <View style={styles.addressContainer}>
            <Text style={styles.addressText}>Deliver to</Text>
            <Image source={require('../image/down.png')} style={styles.chevronIcon} />
            <Text style={styles.addressDetailText}>4102 Pretty View Lane</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={styles.shadow}>
          <Image source={require('../image/Prof.png')} style={[styles.profileIcon,styles.shadow]} />
          </TouchableOpacity>
        </View>
 
        <Text style={styles.title}>What would you like to {'\n'} order?</Text>
 
        <View style={styles.searchAndFilterContainer}>
          <View style={[styles.searchContainer,styles.shadow]}>
            <Image source={require('../image/search.jpg')} style={styles.searchIcon} />
            <Text style={styles.searchPlaceholder}>Find for food or restaurant...</Text>
          </View>
          <TouchableOpacity style={[styles.filterContainer,styles.shadow]}>
            <Image source={require('../image/filter.png')} style={[styles.filterIcon,styles.shadow]} />
          </TouchableOpacity>
        </View>
 
        <FlatList
          data={categories}
          renderItem={renderCategory}
keyExtractor={item => item.name}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
        />
 
        <View style={styles.featuredHeader}>
          <Text style={styles.featuredTitle}>Featured Restaurants</Text>
          <View style={styles.viewAllContainer}>
            <Text style={styles.viewAllText}>View all &gt;</Text>
           
          </View>
        </View>
 
        <FlatList
          data={featuredRestaurants}
          renderItem={renderRestaurant}
keyExtractor={item => item.name}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.restaurantList}
        />
 
        <Text style={styles.popularTitle}>Popular Items</Text>
 
        <FlatList
          data={popularItems}
          renderItem={renderRestaurant}
keyExtractor={item => item.name}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.restaurantList}
        />
      </ScrollView>
      <BottomNavigation />
    </View>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderColor:'gray',
    marginLeft:-10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 4,
  },
  addressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent:'center',
  },
  addressText: {
   fontSize: 13,
        fontFamily:'SofiaProMedium',
        marginRight:-85,
        marginBottom:25,
  },
    chevronIcon: {
        width: 11,
        height: 7,
        marginLeft: 90,
        marginTop: -15,
        marginRight:-40,
        marginBottom:7,
    },
      addressDetailText: {
        fontSize: 15,
        color: '#FF6C4F',
        fontFamily: 'SofiaProBold',
        alignItems: 'center',
        marginTop: 17,
        marginLeft:-70,
    },
  profileIcon: {
    width: 45,
    height: 55,
    borderRadius: 15,
  },
  title: {
    fontSize: 30,
    fontFamily: 'SofiaProBold',
    margin: 15,
    lineHeight: 27,
    color:'#000'
  },
  searchAndFilterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 10,
    backgroundColor: '#fff',
    borderColor:'#fff',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 7,
    flex: 1,
    padding:6,
    
     borderWidth:0.3,
    
  },
  searchIcon: {
    width: 38,
    height: 35,
    marginRight: 10,
  },
  searchPlaceholder: {
    color: '#888',
    
  
  },
  filterContainer: {
    marginLeft: 20,
      borderWidth:0.1,
  },
  filterIcon: {
    width: 40,
    height: 40,
  },
  categoriesContainer: {
    marginTop: 15,
    marginHorizontal: 15,
     
  },
  categoryOval: {
    backgroundColor: '#fff',
    borderRadius: 40,
    left: 8,
    width: 65,
    height: 117,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    marginBottom: 20,
    borderColor: 'gray',
   
  
  },
  selectedCategory: {
    backgroundColor: '#ff6c4f', 
  },
  categoryImage: {
    width: 50,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 30,
    marginBottom:5,
    top:-10,
  },
  categoryText: {
    fontSize: 13,
     marginBottom: 30,
      fontFamily: 'SofiaProMedium',
       color:'#000',
   
    
  },
  featuredHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: 15,
  },
  featuredTitle: {
    fontSize: 20,
     fontFamily:'SofiaProBold',
       color:'#000',
  },
  viewAllContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    color: '#ff6c4f',
    fontFamily: 'SofiaProBold',
  },
  arrowIcon: {
    width: 12,
    height: 12,
    marginLeft: 5,
  },
  restaurantList: {
    marginBottom: 17,
  },
  restaurantContainer: {
      width: 284,
    marginLeft: 15,
    borderWidth:0.17,
    backgroundColor:'#fff',
    borderBottomWidth:0.5,
    borderRadius:10,
      shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 4,

   
   
  },
  restaurantImageContainer: {
    position: 'relative',
  },
  restaurantImage: {
    width: '99.7%',
    height: 140,
    left:0.5,

    borderRadius:4,
  },
  ratingContainer: {
    position: 'absolute',
    top: 8,
    left: 14,
    backgroundColor: '#fff',
    borderRadius: 13,
    height:24,
    width:70,
    padding:1,
   

    
  },
  ratingText: {
    color: '#000',
    fontSize: 13,
    fontFamily:'SofiaProBold',
  },
  reviewText: {
    fontSize: 9,
     fontFamily:'SofiaProBold',
     textAlign:'center',
     
    
  },
  heartContainer: {
    position: 'absolute',
    top: 10,
    right: 3,
  },
  heartIcon: {
    width: 60,
    height: 50,
   
  },
  restaurantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginHorizontal:12,
  },
  restaurantName: {
    fontFamily: 'SofiaProBold',
    fontSize: 14,
   color:'#000',
  
  },
  tickIcon: {
    width: 15,
    height: 15,
    marginLeft: 10,
  },
  deliveryInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
    marginLeft: 10,
  },
  deliveryIcon: {
    width: 20,
    height: 20,
  },
  deliveryText: {
    marginLeft: 5,
    marginRight: 15,
    fontFamily: 'SofiaProMedium',
    
    
  },
  timeIcon: {
    width: 20,
    height: 20,
  },
  timeText: {
    marginLeft: 5,
   fontFamily: 'SofiaProBold',
   
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
    marginLeft: 16,
  },
  tagBox: {
    backgroundColor: '#f3f3f3',
    borderRadius: 5,
    paddingVertical: 4,
    paddingHorizontal: 11,
    marginRight: 7,
    marginBottom: 7,
  },
  tagText: {
    fontFamily: 'SofiaProBold',
    fontSize: 12,
  },
  popularTitle: {
    fontSize: 20,
    fontFamily: 'SofiaProBold',
    margin: 15,
    color:'#000',
  },
  bottomNavigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 60,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#e0e0e0',
  },
  bottomNavigationIcon: {
    width: 25,
    height: 25,
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 4,
  },
});
 
export default HomeScreen;
