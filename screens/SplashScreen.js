import React, { useEffect } from 'react';
import { View, Image, StyleSheet } from 'react-native';
 
const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Welcome');
    }, 2000);
 
     
  })
 
  return (
    <View style={styles.container}>
      <Image source={require('../images/logo.png')} style={styles.logo} />
      <Image source={require('../images/image.png')} style={styles.fullImage} />
    </View>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FF6C4F',
    justifyContent: 'center',
    alignItems: 'center',
  },  
  logo: {
    width: 108, 
    height: 104,
    resizeMode:'contain',
     borderRadius: 28,
    

  },
  fullImage: {
    width: '47%', 
    resizeMode: 'contain',
   // marginTop:2,
   
   
  },
});
 
export default SplashScreen;