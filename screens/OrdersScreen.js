import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
 
const Orders = () => {
    const navigation = useNavigation();
    const [activeTab, setActiveTab] = useState('FoodItems');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [latestOrderAction, setLatestOrderAction] = useState({ id: null, action: null });
 
    return (
        <ScrollView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={[styles.icon,styles.shadow]}>{'<'} </Text>
                </TouchableOpacity>
                <Text style={styles.title}>My Orders</Text>
                <Image source={require('../image/Prof.png')} style={[styles.avatar,styles.shadow]} />
            </View>
 
            {/* Switch Button */}
            <View style={styles.switchContainer}>
                <TouchableOpacity
                    style={[styles.switchButton, activeTab === 'FoodItems' ? styles.activeSwitch : null]}
                    onPress={() => setActiveTab('FoodItems')}
                >
                    <Text style={activeTab === 'FoodItems' ? styles.switchTextActive : styles.switchText}>Food Items</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.switchButton, activeTab === 'Restaurants' ? styles.activeSwitch : null]}
                    onPress={() => setActiveTab('Restaurants')}
                >
                    <Text style={activeTab === 'Restaurants' ? styles.switchTextActive : styles.switchText}>Restaurants</Text>
                </TouchableOpacity>
            </View>
 
            {/* Orders Container */}
            <View style={[styles.orderContainer]}>
                <TouchableOpacity style={[styles.row,styles.shadow]}>
                    <Image source={require('../images/starbucks.jpg')} style={[styles.logo,styles.shadow]} />
                    <View style={styles.orderDetails}>
                        <Text style={styles.itemsText}>3 Items</Text>
                        <Text style={styles.restaurantName}>
                            Starbucks <Image source={require('../image/tick.jpg')} style={styles.verification} />
                        </Text>
                    </View>
                    <Text style={styles.orderNumber}>#264100</Text>
                </TouchableOpacity>
                <View style={styles.row}>
                    <View style={styles.arrivalDetails}>
                        <Text style={styles.estimatedArrival}>Estimated Arrival</Text>
                        <Text style={styles.arrivalTime}><Text style={styles.timeNumber}>25</Text> min</Text>
                    </View>
                    <View style={styles.statusDetails}>
                        <Text style={styles.statusNow}>Now</Text>
                        <Text style={styles.statusFood}>Food on the way</Text>
                    </View>
                </View>
                <View style={styles.buttonsContainer}>
                    <TouchableOpacity
                        style={[
                            styles.cancelButton,
                            selectedOrder === 'cancel' ? styles.buttonClicked : null
                        ]}
                        onPress={() => setSelectedOrder(selectedOrder === 'cancel' ? null : 'cancel')}
                    >
                        <Text style={[
                            styles.buttonText,
                            selectedOrder === 'cancel' ? styles.buttonTextClicked : null
                        ]}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[
                            styles.trackButton,
                            selectedOrder === 'track' ? styles.buttonClicked : null
                        ]}
                        onPress={() => setSelectedOrder(selectedOrder === 'track' ? null : 'track')}
                    >
                        <Text style={[
                            styles.buttonText,
                            selectedOrder === 'track' ? styles.buttonTextClicked : null
                        ]}>Track Order</Text>
                    </TouchableOpacity>
                </View>
            </View>
 
            {/* Latest Orders */}
            <Text style={styles.latestOrdersText}>Latest Orders</Text>
 
            {/* Jimmy John's Order */}
            <View style={[styles.latestOrderContainer, styles.shadow]}>
                <View style={[styles.row,styles.shadow]}>
                    <Image source={require('../images/jimmy.png')} style={[styles.logo,styles.shadow]} />
                    <View style={styles.orderDetails}>
                        <Text style={styles.itemsText}>20 Jun, 10:30 • 3 Items</Text>
                        <Text style={styles.restaurantName}>Jimmy John's <Image source={require('../image/tick.jpg')} style={styles.verification} /></Text>
                        <Text style={styles.orderDelivered}>• Order Delivered</Text>
                    </View>
                    <Text style={styles.orderPrice}>$17.10</Text>
                </View>
                <View style={styles.buttonsContainer}>
                    <TouchableOpacity 
                        style={[
                            styles.rateButton ,
latestOrderAction.id === 'jimmy' && latestOrderAction.action === 'rate' ? styles.buttonClicked : null
                        ]}
onPress={() => setLatestOrderAction(latestOrderAction.id === 'jimmy' && latestOrderAction.action === 'rate' ? { id: null, action: null } : { id: 'jimmy', action: 'rate' }) }
                    >
                        <Text style={[
                            styles.buttonText,
latestOrderAction.id === 'jimmy' && latestOrderAction.action === 'rate' ? styles.buttonTextClicked : null
                        ]}>Rate</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[
                            styles.reOrderButton,
latestOrderAction.id === 'jimmy' && latestOrderAction.action === 'reorder' ? styles.buttonClicked : null
                        ]}
onPress={() => setLatestOrderAction(latestOrderAction.id === 'jimmy' && latestOrderAction.action === 'reorder' ? { id: null, action: null } : { id: 'jimmy', action: 'reorder' })}
                    >
                        <Text style={[
                            styles.buttonText,
latestOrderAction.id === 'jimmy' && latestOrderAction.action === 'reorder' ? styles.buttonTextClicked : null
                        ]}>Re-Order</Text>
                    </TouchableOpacity>
                </View>
            </View>
 
            {/* Subway Order */}
            <View style={styles.latestOrderContainer1}>
                <View style={styles.row}>
                    <Image source={require('../images/subway.png')} style={styles.logo} />
                    <View style={styles.orderDetails}>
                        <Text style={styles.itemsText}>19 Jun, 11:50 • 2 Items</Text>
                        <Text style={styles.restaurantName}>Subway <Image source={require('../image/tick.jpg')} style={styles.verification} /></Text>
                        <Text style={styles.orderDelivered}>• Order Delivered</Text>
                    </View>
                    <Text style={styles.orderPrice}>$20.50</Text>
                </View>
                <View style={styles.buttonsContainer}>
                    <TouchableOpacity
                        style={[
                            styles.rateButton,
latestOrderAction.id === 'subway' && latestOrderAction.action === 'rate' ? styles.buttonClicked : null
                        ]}
onPress={() => setLatestOrderAction(latestOrderAction.id === 'subway' && latestOrderAction.action === 'rate' ? { id: null, action: null } : { id: 'subway', action: 'rate' })}
                    >
                        <Text style={[
                            styles.buttonText,
latestOrderAction.id === 'subway' && latestOrderAction.action === 'rate' ? styles.buttonTextClicked : null
                        ]}>Rate</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[
                            styles.reOrderButton,
latestOrderAction.id === 'subway' && latestOrderAction.action === 'reorder' ? styles.buttonClicked : null
                        ]}
onPress={() => setLatestOrderAction(latestOrderAction.id === 'subway' && latestOrderAction.action === 'reorder' ? { id: null, action: null } : { id: 'subway', action: 'reorder' })}
                    >
                        <Text style={[
                            styles.buttonText,
latestOrderAction.id === 'subway' && latestOrderAction.action === 'reorder' ? styles.buttonTextClicked : null
                        ]}>Re-Order</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
};
 
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 18,
        backgroundColor: 'white',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        backgroundColor: '#FFFFFF',
    },
    icon: {
          fontSize: 20,
     color: '#000',
        left:10,
        backgroundColor:'#fff',
        borderRadius:10,
 paddingHorizontal: 10,
    backgroundColor: 'white',
    padding: 7,
    borderRadius: 10,
    },
    title: {
        fontSize: 20,
        fontFamily: 'SofiaProBold',
        color: 'black',
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 10,
        right:-10,
    },
    switchContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginVertical: 16,
        backgroundColor: 'white',
        borderWidth: 0.1,
        borderRadius: 30,
        width: 350,
        height: 65,
        marginLeft: 5,
        left: 10,
        shadowColor: '#000',
         shadowOpacity: 0.1,
         shadowOffset: { width: 0, height: 2 },
         shadowRadius: 8,
         elevation: 3,
    },
    switchButton: {
        padding: 10,
        borderRadius: 26,
        marginHorizontal: 8,
        width: 160,
        height: 54,
        top:5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    activeSwitch: {
        backgroundColor: '#FF6C4F',
    },
    switchTextActive: {
        color: '#FFFFFF',
        fontSize: 18,
    },
    switchText: {
        color: '#FF6C4F',
        fontSize: 18,
    },
    
    orderContainer: {
        padding: 25,
        backgroundColor: 'white',
        marginBottom: 16,
        borderRadius: 30,
        borderWidth:1.5,
        borderColor:'#fff',
        top:20,

         shadowColor: '#000',
         shadowOpacity: 0.1,
         shadowOffset: { width: 0, height: 2 },
         shadowRadius: 8,
         elevation: 3,
         marginRight:8,
         marginLeft:8,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    logo: {
        width: 60,
        height: 60,
        left:-5,
        top:-15,
       shadowColor: '#000',
         shadowOpacity: 0.1,
         shadowOffset: { width: 0, height: 2 },
         shadowRadius: 8,
         elevation: 3,
         marginRight:8,
         marginLeft:8,
       
    },
    orderDetails: {
        flex: 1,
        marginLeft: 20,
        marginTop: -25,
        fontSize: 18,
    },
    itemsText: {
        fontSize: 13,
        color: 'gray',
    },
    restaurantName: {
        fontSize: 20,
     fontFamily:'SofiaProBold',
     color:'#000',
    },
    verification: {
        width: 12,
        height: 12,
    },
    orderNumber: {
        color: '#FF6C4F',
        marginBottom: 60,
        fontSize: 20,
    },
    arrivalDetails: {
        flex: 1,
    },
    estimatedArrival: {
        fontSize: 16,
        color: 'gray',
    },
    arrivalTime: {
        fontSize: 24,
         fontFamily:'SofiaProBold',
     color:'#000',
    },
    timeNumber: {
        fontSize: 36,
    },
    statusDetails: {
        flex: 1,
        alignItems: 'flex-end',
    },
    statusNow: {
        fontSize: 14,
        color: 'gray',
          fontFamily:'SofiaProBold',
    },
    statusFood: {
        fontSize: 16,
       fontFamily:'SofiaProBold',
     color:'#000',
    },
    buttonsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    cancelButton: {
        flex: 1,
        backgroundColor: 'white',
        alignItems: 'center',
        paddingVertical: 7,
        borderRadius: 24,
        marginRight: 8,
        borderWidth: 0.3,
        borderColor:'#fff',
       
        shadowColor: '#000',
         shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1,
        elevation: 4,
    },
    trackButton: {
        flex: 1,
        backgroundColor: 'white',
        alignItems: 'center',
        paddingVertical: 7,
        borderRadius: 24,
        marginLeft: 7,
        borderWidth: 0.3,
        borderColor:'#fff',
        
        shadowColor: '#000',
         shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1,
        elevation: 4,
    },
    buttonText: {
        color: 'black',
    },
    buttonClicked: {
        backgroundColor: '#FF6C4F',
    },
    buttonTextClicked: {
        color: 'white',
    },
    latestOrdersText: {
        fontSize: 18,
   fontFamily:'SofiaProBold',
     color:'#000',
        marginBottom: 16,
        left:15,
        top:20,
    },
    latestOrderContainer: {
        padding: 35,
        backgroundColor: 'white',
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        marginBottom: 20,
        marginRight:8,
         marginLeft:8,
         top:20,
    },
    orderDelivered: {
        fontSize: 12,
        color: 'green',
    },
    orderPrice: {
        color: '#FF6C4F',
        fontSize: 16,
        fontWeight: 'bold',
    },
    rateButton: {
        flex: 1,
        backgroundColor: 'white',
        alignItems: 'center',
        paddingVertical: 10,
        borderRadius: 20,
        marginRight: 8,
        borderWidth: 1,
        borderColor: '#fff',
        top:5,
        
        shadowColor: '#000',
         shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1,
        elevation: 3,

    },
    reOrderButton: {
        flex: 1,
        backgroundColor: 'white',
        alignItems: 'center',
        paddingVertical: 8,
        borderRadius: 20,
        marginLeft: 8,
        borderWidth: 1,
        top:5,
         borderColor: '#fff',
        
         
        shadowColor: '#000',
         shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1,
        elevation: 3,
    },
      latestOrderContainer1: {
        top:20,
        padding: 30,
        backgroundColor: 'white',
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        marginBottom: 20,
        marginRight:8,
         marginLeft:8,
         borderWidth:0.5,
         borderColor:'#ffff',
          shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1,
        elevation: 4,
    },
    shadow: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1,
        elevation: 4,
    },
});
 
export default Orders;