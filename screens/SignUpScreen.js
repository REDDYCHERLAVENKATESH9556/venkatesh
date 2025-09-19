import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput, ImageBackground, Alert,
  KeyboardAvoidingView, Platform, ScrollView, Image
} from 'react-native';
import PropTypes from 'prop-types';
 
const SignUpScreen = ({ navigation }) => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullNameError, setFullNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
 
  const validateFullName = (name) => {
    const nameRegex = /^[a-zA-Z\s]+$/;
    return nameRegex.test(name.trim());
  };
 
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
 
  const validatePassword = (password) => {
    return password.length >= 6;
  };
 
  const handleSignUp = () => {
    setFullNameError('');
    setEmailError('');
    setPasswordError('');
 
    if (!fullName && !email && !password) {
      setFullNameError('Please Enter a name .'),
      setEmailError('Please Enter a Email-id.'),
      setPasswordError('Please Enter a password.');
      return;
    }
 
    if (!validateFullName(fullName)) {
      setFullNameError('Please provide a correct name.');
      return;
    }
 
    if (!validateEmail(email)) {
      setEmailError('Please provide a correct email address.');
      return;
    }
 
    if (!validatePassword(password)) {
      setPasswordError('Password must contain at least 6 letters.');
      return;
    }
 
    Alert.alert('Success', 'All details are correct. You can proceed!');
    navigation.navigate('Verification'); 
  };
 
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : null}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <ImageBackground source={require('../images/loginBg.png')} style={styles.backgroundImage}>
          <View style={[styles.container,styles.shadow]}>
            <Text style={styles.title}>Sign Up</Text>
            <InputField
              label="Full name"
              value={fullName}
              onChangeText={(text) => {
                setFullName(text);
                setFullNameError('');
              }}
              placeholder="Full name"
              accessibilityLabel="Full name input"
              errorMessage={fullNameError}
            />
            <InputField
              label="E-mail"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                setEmailError('');
              }}
              placeholder="E-mail"
              keyboardType="email-address"
              accessibilityLabel="Email input"
              errorMessage={emailError}
            />
            <InputField
              label="Password"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                setPasswordError('');
              }}
              placeholder="Password"
              secureTextEntry={!passwordVisible}
              accessibilityLabel="Password input"
              errorMessage={passwordError}
              rightIcon={
                <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
                  <Image source={passwordVisible ? require('../images/eye.png') : require('../images/eye.png')} style={styles.eyeIcon} />
                </TouchableOpacity>
              }
            />
            <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
              <Text style={styles.signUpButtonText}>SIGN UP</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.loginLink}>
              <View style={styles.loginTextContainer}>
                <Text style={styles.loginText}>Already have an account?</Text>
                <Text style={styles.loginLinkText}>Login</Text>
              </View>
            </TouchableOpacity>
            <View style={styles.footer}>
              <View style={styles.horizontalLineContainer}>
                <View style={styles.horizontalLine} />
                <Text style={styles.orText}>Sign Up with</Text>
                <View style={styles.horizontalLine} />
              </View>
              
              <View style={styles.socialButtons}>
                <TouchableOpacity style={[styles.socialButton, styles.shadow]}>
                  <Image source={require('../images/fb.jpg')} style={styles.socialLogo} />
                  <Text style={styles.socialButtonText}>FACEBOOK</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.socialButton, styles.shadow]}>
                  <Image source={require('../images/google.png')} style={styles.socialLogo} />
                  <Text style={styles.socialButtonText}>GOOGLE</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ImageBackground>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
 
const InputField = ({ label, value, onChangeText, placeholder, keyboardType = 'default', accessibilityLabel, errorMessage, secureTextEntry = false, rightIcon }) => {
  const [isFocused, setIsFocused] = useState(false);
 
  return (
    <View style={[styles.inputContainer,styles.shadow]}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={[styles.inputWrapper, isFocused && styles.inputFocused,styles.shadow]}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#000"
          keyboardType={keyboardType}
          accessibilityLabel={accessibilityLabel}
          secureTextEntry={secureTextEntry}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {rightIcon}
      </View>
      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
    </View>
  );
};
 
InputField.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChangeText: PropTypes.func.isRequired,
  placeholder: PropTypes.string.isRequired,
  keyboardType: PropTypes.string,
  accessibilityLabel: PropTypes.string.isRequired,
  errorMessage: PropTypes.string,
  secureTextEntry: PropTypes.bool,
  rightIcon: PropTypes.element,
};
 
const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 30,
  },
  title: {
    fontSize: 36,
    
    color: '#000',
    marginBottom: 30,
    alignSelf: 'flex-start',
    marginTop:60,
    fontFamily:'SofiaProBold',
    marginLeft:7,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 27,
    
  },
  inputLabel: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 8,
    marginLeft:7,
    fontFamily:'SofiaProMedium',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  inputFocused: {
    borderColor: '#FF6C4F',
  },
  input: {
    flex: 1,
    padding: 15,
    color: '#000',
  },
  eyeIcon: {
    width: 18,
    height: 15,
    marginRight: 10,
  },
  errorText: {
    color: 'red',
    marginTop: 7,
    marginLeft:10,
    
  },
  signUpButton: {
    width: '69%',
    padding: 15,
    backgroundColor: '#FF6C4F',
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 3,
  },
  signUpButtonText: {
    color: '#fff',
    fontSize: 18,
      fontFamily:'SofiaProMedium',
  },
  loginLink: {
    marginTop: 20,
  },
  loginTextContainer: {
    flexDirection: 'row',
  },
  loginText: {
    color: '#000', 
    fontFamily:'SofiaProMedium',
    
  },
  loginLinkText: {
    color: '#FF6C4F', 
    fontWeight: 'bold',
    marginLeft: 5,
    fontFamily:'SofiaProMedium',
  },
footer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 10,
  
    marginTop: 10,
  },
  horizontalLineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: 12,
  },
  horizontalLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#ccc',
  },
  orText: {
    color: '#000',
    marginHorizontal: 22,
    fontFamily:'SofiaProMedium',
    fontSize: 16,
     marginBottom: 9,
     
  },


  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '120%',
    fontFamily:'SofiaProMedium',
    fontSize: 10,
   
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'centre',
    padding: 14,
    backgroundColor: '#fff',
    borderRadius: 30,
     paddingVertical: 16,
    marginHorizontal: 26,
    marginTop: 1,
   

  },
  socialLogo: {
    width: 30,
    height: 27,
    marginRight: 5,
    
  },
  socialButtonText: {
    color: '#000',
    fontSize: 17,
     fontFamily:'SofiaProMedium',
     padding:1,
    
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
});
 
export default SignUpScreen;
