
import React, { useState } from 'react';
import { View, Text, StyleSheet, ImageBackground, TextInput, TouchableOpacity, Alert } from 'react-native';
 
const ResetScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
 
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
 
  const handleSendPassword = () => {
    if (!validateEmail(email)) {
      setEmailError('Please provide a valid email');
    } else {
      setEmailError('');
      Alert.alert('Success', 'A new password has been sent to your email account');
      
    }
  };
 
  return (
    <ImageBackground source={require('../images/loginBg.png')} style={styles.backgroundImage}>
      <View style={[styles.container,styles.shadow]}>
        <TouchableOpacity style={[styles.backButton,styles.shadow]} onPress={() => navigation.goBack()} accessible={true} accessibilityLabel="Back">
          <Text style={styles.backButtonText}>{'<'}</Text>
        </TouchableOpacity>
        <View style={styles.header}>
          <Text style={styles.title}>Reset Password</Text>
          <Text style={styles.instructions}>
            Please enter your email address to {'\n'}request a password reset.
          </Text>
        </View>
        <TextInput
          style={[styles.input, email && styles.inputActive,styles.shadow]}
          placeholder="Your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
        <TouchableOpacity style={styles.sendButton} onPress={handleSendPassword} accessible={true} accessibilityLabel="Send new password">
          <Text style={styles.sendButtonText}>SEND NEW PASSWORD</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};
 
const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  backButtonText: {
    fontSize: 24,
    color: '#000',
  },
  header: {
    alignItems: 'flex-start',
    width: '100%',
    paddingHorizontal: 10,
    marginTop: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontFamily:'SofiaProBold',
    marginBottom: 10,
    color: '#000',

    

  },
  instructions: {
    fontSize: 15,
    color: 'gray',
    lineHeight: 25,
     fontFamily:'SofiaProMedium',
       marginHorizontal:5,
  },
  input: {
    width: '96%',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc', 
    borderRadius: 10,
    marginBottom: 25,
    backgroundColor: '#fff',
    fontSize: 18,
    marginLeft:10,
  },
  inputActive: {
    borderColor: '#FF6C4F', 
  },
  errorText: {
    alignSelf: 'flex-start',
    color: 'red',
    marginBottom: 10,
  },
  sendButton: {
    width: '70%',
    backgroundColor: '#FF6C4F',
    padding: 20,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 20,
  },
  sendButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
   shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
});
 
export default ResetScreen;
 