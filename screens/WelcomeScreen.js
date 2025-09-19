import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ImageBackground,
    TouchableOpacity,
    Image,
    Button, 
} from 'react-native';
 
const WelcomeScreen = ({ navigation }) => {
    return (
        <ImageBackground
            source={require('../images/background.png')}
            style={styles.backgroundImage}
        >
            <TouchableOpacity
                style={styles.skipButton}
                onPress={() => navigation.navigate('SignUp')}
            >
                <Text style={styles.skipButtonText}>Skip</Text>
            </TouchableOpacity>
 
            <View style={styles.contentContainer}>
                <View style={styles.topContainer}>
                    <Text style={styles.welcomeText}>Welcome to</Text>
                    <Text style={styles.foodHubText}>FoodHub</Text>
                    <Text style={styles.descriptionText}>
                        Your favourite foods delivered {'\n'} fast at your door.
                    </Text>
                </View>
 
                <View style={styles.bottomContainer}>
                    <View style={styles.signInWithContainer}>
                        <View style={styles.line} />
                        <Text style={styles.signInWithText}>Sign in with</Text>
                        <View style={styles.line} />
                    </View>
                    <View style={styles.publicButtons}>
                        <TouchableOpacity style={styles.publicButton}>
                            <Image
                                source={require('../images/fb.jpg')}
                                style={styles.publicIcon}
                            />
                           <Text style={[styles.socialButtonText, { color: '#000' },styles.shadow]}>FACEBOOK</Text>
                        </TouchableOpacity>
 
                        <TouchableOpacity style={styles.publicButton}>
                            <Image
                                source={require('../images/google.png')}
                                style={styles.publicIcon}
                            />
                            <Text style={[styles.socialButtonText, { color: '#000' },styles.shadow]}>GOOGLE    </Text>
                        </TouchableOpacity>
                    </View>
 
                    <TouchableOpacity
                        style={styles.emailPhoneButton}
                        onPress={() => navigation.navigate('SignUp')}
                    >
                        <Text style={styles.emailPhoneButtonText}>
                            Start with email or phone
                        </Text>
                    </TouchableOpacity>
 
                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                        <Text style={styles.signInText}>
                            Already have an account?{' '}
                            <Text style={styles.signInLink}>Sign In</Text>
                        </Text>
                    </TouchableOpacity>
                </View>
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
    skipButton: {
        position: 'absolute',
        top: 25,
        right: 28,
        paddingHorizontal: 13,
        paddingVertical: 6,
        backgroundColor: '#fff',
        borderRadius: 20,
    },
    skipButtonText: {
        fontSize: 15,
        color: '#FF6C4F',
        fontFamily:'SofiaProMedium',
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    topContainer: {
        alignItems: 'center',
        marginTop: '45%',
    },
    welcomeText: {
        fontSize: 55,
        textAlign: 'left',
        alignSelf: 'flex-start',
        color: '#000',
        fontFamily:'SofiaProBold',
        marginLeft:14,
    },
    foodHubText: {
        fontSize: 42,
       
        color: '#FF6C4F',
        textAlign: 'left',
        alignSelf: 'flex-start',
        fontFamily:'SofiaProBold',
        marginLeft:20,
    },
    descriptionText: {
        fontSize: 19,
        textAlign: 'left',
        color: '#5C5D6C',
        marginVertical: 10,
        paddingHorizontal: 5, 
        alignSelf: 'flex-start',
        marginLeft: 17,
        lineHeight: 26,
        fontFamily:'SofiaProMedium',
       

        
    },
    bottomContainer: {
        alignItems: 'center',
        paddingHorizontal: 25,
        justifyContent: 'flex-end',
        flex: 1,
        marginBottom:10,

    },
    signInWithContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 9,
    },
    line: {
        flex: 1,
        height: 1.4,
        backgroundColor: 'gray',
    },
    signInWithText: {
        fontSize: 14,
        color: '#ffffff',
        marginHorizontal: 18,
    
        textAlign: 'center',
        fontFamily:'SofiaProMedium',
        
    },
    publicButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '108%',
        marginBottom: 13,
        marginTop:0,
        padding:15,
        right:10,
        left:0,
    },
    publicButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingVertical: 10,
        paddingHorizontal: 30,
        paddingRight:14,
        paddingLeft:13,
        borderRadius: 30,
        marginTop:-1,
       marginBottom:8,
       padding:14,
        
         
      
        
    },
    publicIcon: {
        width: 32,
        height: 29,
        marginRight: 19,
        
    },
    publicText: {
        fontSize: 16,
        color: '#000',
       fontFamily:'SofiaProBold',
       
      
        
    },
    emailPhoneButton: {
        backgroundColor: '#5C5D6C',
        borderColor: '#fff',
        paddingVertical: 13,
        paddingHorizontal:50,
        borderRadius: 40,
        borderWidth:1,
        marginTop:-10,
        padding:30,
      
        
    },
    emailPhoneButtonText: {
        color: '#fff',
        fontSize: 18,
        textAlign:'centre',         
        borderColor: '#fff',
        fontFamily:'SofiaProMedium',
         
        
        
    },
   
    signInText: {
        fontSize: 15,
        color: '#fff',
        textAlign: 'center',
        marginTop: 12,
        fontFamily:'SofiaProMedium',
    },
    signInLink: {
        color: '#fff',
        textDecorationLine: 'underline',

    },
      shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 7,
  },
});
 
export default WelcomeScreen;

