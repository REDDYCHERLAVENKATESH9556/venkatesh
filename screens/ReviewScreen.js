import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
 
const ReviewScreen = ({ navigation }) => {
  const [rating, setRating] = useState(0);
 
  const handleRating = (star) => {
    setRating(star);
  };
 
  return (
    <View style={styles.container}>
      <TouchableOpacity style={[styles.backButton,styles.shadow]} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>{'<'}</Text>
      </TouchableOpacity>
 
      <Image
        source={require('../images/hut.png')} 
        style={[styles.logo,styles.shadow]}
      />
 
      <Text style={styles.questionText}>How was your last </Text>
      <Text style={styles.questionText1}>order from Pizza Hut? </Text>
      <Text style={styles.goodText}>Good</Text>
 
      <View style={styles.starContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity key={star} onPress={() => handleRating(star)}>
            <Text style={styles.star}>{rating >= star ? '★' : '☆'}</Text>
          </TouchableOpacity>
        ))}
      </View>
 
      <Text style={styles.transparentText}>Write</Text>
      <View style={styles.horizontalLine} />
 
      <TouchableOpacity style={[styles.submitButton,styles.shadow]}>
        <Text style={styles.submitButtonText}>SUBMIT</Text>
      </TouchableOpacity>
    </View>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 30,
    backgroundColor: '#fff',
      padding: 8,
    borderRadius: 9,
     paddingHorizontal: 10,
    paddingVertical: 5,
   
  },
  backButtonText: {
    fontSize: 25,
    color: '#000',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
   marginTop:20,
   backgroundColor:'#fff',
  },
  questionText: {
    fontSize: 25,
    textAlign: 'center',
    marginBottom: 10,
    fontFamily:'SofiaProMedium',
    color:'#000',
     marginTop:20,
  },
    questionText1: {
    fontSize: 25,
    textAlign: 'center',
    marginBottom: 10,
    fontFamily:'SofiaProMedium',
    color:'#000',
  },
  goodText: {
    fontSize: 20,
    marginBottom: -10,
    color:'#ff6c47'
  },
  starContainer: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  star: {
    fontSize: 60,
    color: '#FFD700',
    marginHorizontal: 5,
  },
  transparentText: {
    fontSize: 16,
    color: 'gray',
    marginLeft:-260,
        fontFamily:'SofiaProMedium',
        marginBottom: 10,

  },
  horizontalLine: {
    width: '90%',
    height: 0.9,
    backgroundColor: '#000',
    marginBottom: 20,
  },
  submitButton: {
    backgroundColor: '#ff6c47',
    paddingVertical: 15,
    paddingHorizontal: 70,
    borderRadius: 25,
    marginTop:100,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
     fontFamily:'SofiaProBold',
  },
   shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 4,
  },
});
 
export default ReviewScreen;