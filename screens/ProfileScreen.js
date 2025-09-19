import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Image,ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { launchImageLibrary } from 'react-native-image-picker';
 
 
const ProfileScreen = () => {
  const navigation = useNavigation();
  const [fullName, setFullName] = useState('Venkatesh');
  const [email, setEmail] = useState('venky@gmail.com');
  const [phoneNumber, setPhoneNumber] = useState('9550028538');
const [profileImage, setProfileImage] = useState(require('../image/Prof.png'));
  const [focusedInput, setFocusedInput] = useState(null);
 const chooseImage = () => {
    const options = {
      mediaType: 'photo',
      quality: 1,
    };
 
    launchImageLibrary(options, response => {
      if (response.assets && response.assets.length > 0) {
        const source = { uri: response.assets[0].uri };
        setProfileImage(source);
      }
    });
  };
 
  return (
    <View style={styles.container}>
        <ImageBackground source={require('../images/loginBg.png')} style={styles.backgroundImage}>
    
    
      <TouchableOpacity style={[styles.backButton,styles.shadow]} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>{'<'}</Text>
      </TouchableOpacity>
	<View style={styles.profileImageContainer}>
        <Image source={profileImage} style={styles.profileImage} />
        <TouchableOpacity onPress={chooseImage} style={styles.cameraIconContainer}>
          <Image source={require('../image/cam.jpg')} style={styles.cameraIcon} />
        </TouchableOpacity>
      </View>
      
      <Text style={styles.profileName}>venkatesh Reddycherla</Text>
      <Text style={styles.edit}>EditProfile</Text>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Full name</Text>
        <TextInput
          style={[
            styles.input,styles.shadow,
            focusedInput === 'fullName' && styles.inputFocus,
            { backgroundColor: focusedInput === 'fullName' ? '#f0f0f0' : '#fff' }
          ]}
          value={fullName}
          onChangeText={setFullName}
          onFocus={() => setFocusedInput('fullName')}
          onBlur={() => setFocusedInput(null)}
        />
      </View>
      <View style={[styles.inputContainer,styles.shadow]}>
        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={[
            styles.input,styles.shadow,
            focusedInput === 'email' && styles.inputFocus,
            { backgroundColor: focusedInput === 'email' ? '#f0f0f0' : '#fff' }
          ]}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          onFocus={() => setFocusedInput('email')}
          onBlur={() => setFocusedInput(null)}
        />
      </View>
      <View style={[styles.inputContainer,styles.shadow]}>
        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={[
            styles.input,styles.shadow,
            focusedInput === 'phoneNumber' && styles.inputFocus,
            { backgroundColor: focusedInput === 'phoneNumber' ? '#f0f0f0' : '#fff' }
          ]}
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          keyboardType="phone-pad"
          onFocus={() => setFocusedInput('phoneNumber')}
          onBlur={() => setFocusedInput(null)}
        />
      </View>
    
    </ImageBackground>
    </View>
  );
};
 
const styles = StyleSheet.create({
   backgroundImage: {
    flex: 1,
    width: '100%',
    height: '120%',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fff',
 
 
  
    
  },
  backButton: {
    position: 'absolute',
    top: 30,
    left: 30,
    zIndex: 3,
    paddingHorizontal: 14,
    paddingVertical: 5,
    backgroundColor: '#fff',
    borderRadius: 10,
     borderColor: '#ccc',
  },
  backButtonText: {
    color: '#000',
    fontSize: 23,
  },
  profileImageContainer: {
    marginTop: 60,
    position: 'relative',
    marginLeft:150,
  },
  edit:{
    fontFamily: 'SofiaProMedium',
     marginLeft:170,
  },
  profileImage: {
    borderRadius: 50,
    width: 100,
    height: 100,
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 20,
    height: 20,
    backgroundColor: '#fff',
    borderRadius: 50,
    padding: 3,
    elevation: 2,
    marginRight:160,
  },
  profileName: {
    fontSize: 20,
    marginTop: 10,
    fontFamily: 'SofiaProBold',
    color:'#000',
     marginLeft:110,
  },
  inputContainer: {
    width: '95%',
    marginTop: 36,
    
    
  },
  label: {
    marginBottom: 7,
    fontFamily: 'SofiaProMedium',
    marginLeft:40,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    padding: 14,
    backgroundColor: '#fff',
    fontFamily: 'SofiaProBold',
    marginLeft:30,
    marginHorizontal:10,
  },
  inputFocus: {
    borderColor: '#ff6c4f',
  },
   shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 5,
  },
});
 
export default ProfileScreen;
