import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import{useNavigation} from '@react-navigation/native';

const WelcomeScreen = () => {
    const navigation =useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>Gradle</Text>
        <Text style={styles.subtitle}>Your own AI assistant</Text>
      </View>

      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/images/welcome.png')}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <TouchableOpacity onPress={()=>navigation.navigate('Home')}
      
      style={styles.button}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor:'#E9D5FF',
  },

  textContainer: {
    alignItems: 'center',
  },

  title: {
    fontSize:wp('10%'),
    fontWeight: 'bold',
    color: '#4B5563', // gray-700
    textAlign: 'center',
  },

  subtitle: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: 'gray', // 
    textAlign: 'center',
    marginTop: 4,
  },

  imageContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },

  image: {
    width: wp('75%'),
    height: wp('75%'),
  },

  button: {
    backgroundColor: '#7C3AED', 
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 16,
  },

  buttonText: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});