import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
 
const BottomNavigation = () => {
  return (
    <View style={styles.container}>
      <Image source={require('../image/home.png')} style={styles.icon} />
      <Image source={require('../image/location.png')} style={styles.icon} />
      <Image source={require('../image/cart.png')} style={styles.icon} />
      <Image source={require('../image/like.png')} style={styles.icon} />
      <Image source={require('../image/notification.png')} style={styles.icon} />
    </View>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#ddd',
  },
  icon: {
    width: 30,
    height: 30,
  },
});
 
export default BottomNavigation;