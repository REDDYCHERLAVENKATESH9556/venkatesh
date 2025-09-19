import React, { useState } from 'react';
import { View, Text, StyleSheet, ImageBackground, TextInput, TouchableOpacity, Image, Alert, KeyboardAvoidingView, ScrollView } from 'react-native';
 
const LoginScreen = ({ navigation }) => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
 
  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };
 
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
 
  const handleLogin = () => {
    let valid = true;
 
    if (email === '') {
      setEmailError('Please enter the  email');
      valid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Enter the valid email address');
      valid = false;
    } else {
      setEmailError('');
    }
 
    if (password === '') {
      setPasswordError('please enter the password');
      valid = false;
    } else if (password.length < 6) {
      setPasswordError('Password must be 6 letters');
      valid = false;
    } else {
      setPasswordError('');
    }
 
    if (valid) {
      navigation.navigate('Home');
      
    } 
   
      
  };
 
  return (
    <ImageBackground source={require('../images/loginBg.png')} style={styles.backgroundImage}>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
          <View style={styles.container}>
            <TouchableOpacity style={[styles.backIcon,styles.shadow]} onPress={() => navigation.goBack()} accessible={true} accessibilityLabel="Go back">
              <Text style={[styles.backIconText,styles.shadow]}>{'<'}</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Login</Text>
 
            <Text style={styles.inputTitle}>E-mail</Text>
            <TextInput
              style={[
                styles.input,
                { fontWeight: email ? 'bold' : 'normal' },
                emailFocused ? styles.focusedInput : styles.unfocusedInput,
                emailError ? styles.errorInput : {}, styles.shadow,
              ]}
              placeholder="Your email or phone"
              value={email}
              onChangeText={setEmail}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
 
            <Text style={styles.inputTitle}>Password</Text>
            <View style={[
              styles.passwordContainer,
              passwordFocused ? styles.focusedInput : styles.unfocusedInput,
              passwordError ? styles.errorInput : {}, styles.shadow,
            ]}>
              <TextInput
                style={[styles.passwordInput, { fontWeight: password ? 'bold' : 'normal' }]}
                placeholder="Password"
                secureTextEntry={!passwordVisible}
                value={password}
                onChangeText={setPassword}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
                autoCapitalize="none"
              />
              <TouchableOpacity style={styles.eyeIcon} onPress={togglePasswordVisibility} accessible={true} accessibilityLabel="Toggle password visibility">
                <Image
                  source={passwordVisible ? require('../images/eye.png') : require('../images/eye.png')}
                  style={styles.eyeIconImage}
                />
              </TouchableOpacity>
            </View>
            {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}
 
            <TouchableOpacity onPress={() => navigation.navigate('Reset')} accessible={true} accessibilityLabel="Forgot password">
              <Text style={styles.forgotPassword}>Forgot password?</Text>
            </TouchableOpacity>
 
            <TouchableOpacity style={[styles.loginButton,styles.shadow]} onPress={handleLogin} accessible={true} accessibilityLabel="Login">
              <Text style={styles.loginButtonText}>LOGIN</Text>
            </TouchableOpacity>
 
            <TouchableOpacity onPress={() => navigation.navigate('SignUp')} accessible={true} accessibilityLabel="SignUp">
              <Text style={styles.signupText}>
                Don't have an account? <Text style={styles.signupLink}>Sign Up</Text>
              </Text>
            </TouchableOpacity>
 
            <View style={styles.socialContainer}>
              <View style={styles.lineContainer}>
                <View style={styles.line} />
                <Text style={styles.socialText}>Sign in with</Text>
                <View style={styles.line} />
              </View>
              <View style={styles.socialButtons}>
                <TouchableOpacity style={[styles.socialButton, styles.shadow]} accessible={true} accessibilityLabel="Login with Facebook">
                  <Image source={require('../images/fb.jpg')} style={styles.socialIcon} />
                  <Text style={[styles.socialButtonText,, { color: '#000' }]}>FACEBOOK</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.socialButton, styles.shadow]} accessible={true} accessibilityLabel="Login with Google">
                  <Image source={require('../images/google.png')} style={styles.socialIcon} />
                  <Text style={[styles.socialButtonText, { color: '#000' }]}>GOOGLE</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  backIcon: {
    position: 'absolute',
    top: 40,
    left: 25,
      paddingTop:2,
    backgroundColor: '#fff',
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 10,
    marginBottom: 20,
  },
  backIconText: {
    fontSize: 30,
    color: '#000',
  },
  title: {
    fontSize: 34,
  
    marginBottom: 10,
    color: '#000',
    alignSelf: 'flex-start',
    marginTop: 170,
    fontFamily:'SofiaProBold',
    paddingLeft:5,

  },
  inputTitle: {
    alignSelf: 'flex-start',
    fontSize: 16,
    color: 'gray',
    marginBottom: 10,
    marginTop: 20,
    paddingLeft:5,
    fontFamily:'SofiaProMedium',
  },
  input: {
    width: '100%',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  focusedInput: {
    borderColor: 'red',
  },
  unfocusedInput: {
    borderColor: '#ddd',
  },
  errorInput: {
    borderColor: 'red',
  },
  passwordContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 20,
    backgroundColor: '#fff',
    position: 'relative',
  },
  passwordInput: {
    flex: 1,
    padding: 15,
  },
  eyeIcon: {
    position: 'absolute',
    right: 15,
    top: '50%',
    transform: [{ translateY: -12 }],
  },
  eyeIconImage: {
    width: 18,
    height: 15,
  },
  errorText: {
    alignSelf: 'flex-start',
    color: 'red',
    marginBottom: 10,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    color: '#FF6C4F',
    marginBottom: 20,
    marginTop: 10,
  },
  loginButton: {
    width: '60%',
    backgroundColor: '#FF6C4F',
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 28,
    marginTop: 10,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',

  },
  signupText: {
    color: 'black',
    marginBottom: 40,
    fontFamily:'SofiaProMedium',
  },
  signupLink: {
    color: '#FF6C4F',
    fontFamily:'SofiaProMedium',

  },
  socialContainer: {
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 40, 
  },
  lineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '110%',
    marginBottom: 20,
  },
  line: {
    flex: 1,
    height:1,
    backgroundColor: '#ddd',
  },
  socialText: {
    marginHorizontal: 10,
    color: '#000',
      fontFamily:'SofiaProMedium',
   
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '114%',
    
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 2,
    paddingVertical: 13,
    marginHorizontal: 10,

    borderRadius: 30,
    backgroundColor: '#fff',
  },
  socialIcon: {
    width: 27,
    height: 27,
    marginRight: 5,
  },
  socialButtonText: {
    fontSize: 16,
    color: '#000',
     fontFamily:'SofiaProMedium',
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 4,
  },
});
 
export default LoginScreen;
