import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ImageBackground, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
 
const VerificationScreen = () => {
  const [verificationCode, setVerificationCode] = useState(['', '', '', '']);
  const inputRefs = useRef([]);
  const navigation = useNavigation();
 
  const handleVerification = (index, value) => {
    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);
 
    if (value && index < 3) {
      inputRefs.current[index + 1].focus();
    } else if (!value && index > 0) {
      inputRefs.current[index - 1].focus();
    }
 
    // Check if all inputs are filled
    if (newCode.every(code => code !== '')) {
      Alert.alert(
        'Verification Code Sent',
        'The verification code has been sent to your email account.',
        [{ text: 'OK', onPress: () => navigation.navigate('Home') }]
      );
    }
  };
 
  const handleResendCode = () => {
    console.log('Resend code');
    
  };
 
  const handleSubmit = () => {
    const code = verificationCode.join('');
    console.log('Verification code submitted:', code);
    
  };
 
  return (
    <ImageBackground source={require('../images/loginBg.png')} style={styles.backgroundImage}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.skipButton} onPress={() => navigation.goBack()}>
          <Text style={styles.skipButtonText}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Verification Code</Text>
        <Text style={styles.subtitle}>Please type the verification code sent to prelooksstudio@gmail.com</Text>
        <View style={styles.codeContainer}>
          {verificationCode.map((code, index) => (
            <TextInput
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              style={[styles.codeInput, { borderColor: code ? '#FF6C4F' : '#ddd' }]} // Change border color based on input value
              value={code}
              onChangeText={(value) => handleVerification(index, value)}
              maxLength={1}
              keyboardType="number-pad"
              placeholder=""
              placeholderTextColor="#FF6C4F"
              onKeyPress={({ nativeEvent }) => {
                if (nativeEvent.key === 'Backspace' && !code) {
                  handleVerification(index - 1, '');
                }
              }}
            />
          ))}
        </View>
        <TouchableOpacity style={styles.resendContainer} onPress={handleResendCode}>
          <Text style={styles.resendText}>I don't receive a code! <Text style={styles.resendLink}>Please resend</Text></Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Submit</Text>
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
    paddingTop: 170,
  },
  skipButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    backgroundColor: '#fff',
  paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 20,
  },
  skipButtonText: {
    fontSize: 30,
    color: '#000',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
    alignSelf: 'flex-start',
    marginLeft: 20,
  },
  subtitle: {
    fontSize: 16,
    color: 'gray',
    textAlign: 'left',
    marginBottom: 40,
    alignSelf: 'flex-start',
    marginLeft: 20,
  },
  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 40,
    alignSelf: 'flex-start',
    marginLeft: 14,
  },
  codeInput: {
    width: 60,
    height: 60,
    borderWidth: 1,
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 24,
    color: '#FF6C4F',
    marginHorizontal: 10,
  },
  resendContainer: {
    alignSelf: 'flex-start',
    marginLeft: 50,
    marginTop: -10,
  },
  resendText: {
    color: 'gray',
    fontSize: 16,
  },
  resendLink: {
    color: '#FF6C4F',
    fontWeight: 'bold',
  },
  submitButton: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
 
export default VerificationScreen;