import 'react-native-gesture-handler';
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import SplashScreen from '../screens/SplashScreen';
import SignUpScreen from '../screens/SignUpScreen';
import VerificationScreen from '../screens/VerificationScreen';
import ResetScreen from '../screens/ResetScreen';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CustomDrawerContent from '../screens/CustomDrawerContent';
import PizzaScreen from '../screens/PizzaScreen';
import CartScreen from '../screens/CartScreen';
 import TacosScreen from '../screens/TacosScreen';
 import BottomNavigation from '../screens/BottomNavigation';
 import DeliveryScreen from '../screens/DeliveryScreen';
import FavouritesScreen from '../screens/FavouritesScreen';
import RatingScreen from '../screens/RatingScreen';
import ReviewScreen from '../screens/ReviewScreen';
import OrdersScreen from '../screens/OrdersScreen';
import ApiScreen from '../screens/ApiScreen';
import CommentsScreen from '../screens/CommentsScreen';
 
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();
 
const DrawerNavigator = () => {
  return (
    <Drawer.Navigator drawerContent={(props) => <CustomDrawerContent {...props} />}>
      <Drawer.Screen name="Home" component={HomeScreen} />
      {/* <Drawer.Screen name="Profile" component={ProfileScreen} /> */}
    </Drawer.Navigator>
  );
};
 
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen name="Splash" 
        component={SplashScreen}
         options={{ headerShown: false }} />
        <Stack.Screen name="Welcome"
         component={WelcomeScreen}
          options={{ headerShown: false }} />
        <Stack.Screen name="Login" 
        component={LoginScreen}
         options={{ headerShown: false }} />
        <Stack.Screen name="SignUp"
         component={SignUpScreen}
          options={{ headerShown: false }} />
        <Stack.Screen name="Verification" 
        component={VerificationScreen}
         options={{ headerShown: false }} />
        <Stack.Screen name="Reset" 
        component={ResetScreen}
         options={{ headerShown: false }} />
        <Stack.Screen name="Home" 
        component={HomeScreen}
         options={{ headerShown: false }} />
        <Stack.Screen name="Drawer"
         component={DrawerNavigator}
          options={{ headerShown: false }} />
        <Stack.Screen name="Profile"
         component={ProfileScreen} 
         options={{ headerShown: false }} />
        <Stack.Screen name="Cart"
         component={CartScreen} 
         options={{ headerShown: false }} />
        <Stack.Screen name="Pizza" 
        component={PizzaScreen} 
        options={{ headerShown: false }} />
         <Stack.Screen name="Tacos" 
         component={TacosScreen} 
         options={{ headerShown: false }} />
        <Stack.Screen name="Delivery" 
        component={DeliveryScreen}
         options={{ headerShown: false }} />
         <Stack.Screen name="Favourites" 
         component={FavouritesScreen} 
         options={{ headerShown: false }} />
          <Stack.Screen name="Rating"
           component={RatingScreen}
            options={{ headerShown: false }} />
          <Stack.Screen name="Review" 
          component={ReviewScreen}
           options={{ headerShown: false }} />
          <Stack.Screen name="Orders"
           component={OrdersScreen}
            options={{ headerShown: false }} />
          <Stack.Screen name="Api" 
          component={ApiScreen} 
          options={{ headerShown: false }} />
          <Stack.Screen name="Comments"
           component={CommentsScreen} 
           options={{ headerShown: false }} />
         

      </Stack.Navigator>
    </NavigationContainer>
  );
}
