import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export default function Features() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Features</Text>

      {/* ChatGPT */}
      <View style={styles.card1}>
        <View style={styles.cardHeader}>
          <Image
            source={require('../../assets/images/chatgptIcon.png')}
            style={styles.icon}
          />
          <Text style={styles.cardTitle}>ChatGPT</Text>
        </View>

        <Text style={styles.cardText}>
          ChatGPT can provide you with instant and knowledgeable
          responses, assist you with creative ideas on a wide range
          of topics.
        </Text>
      </View>

      {/* DALL-E */}
      <View style={styles.card2}>
        <View style={styles.cardHeader}>
          <Image
            source={require('../../assets/images/dalleIcon.png')}
            style={styles.icon}
          />
          <Text style={styles.cardTitle}>DALL-E</Text>
        </View>

        <Text style={styles.cardText}>
          DALL-E can generate imaginative and diverse images from
          textual descriptions, expanding the boundaries of visual
          creativity.
        </Text>
      </View>

      {/* Smart AI */}
      <View style={styles.card3}>
        <View style={styles.cardHeader}>
          <Image
            source={require('../../assets/images/smartai.png')}
            style={styles.icon}
          />
          <Text style={styles.cardTitle}>Smart AI</Text>
        </View>

        <Text style={styles.cardText}>
          A powerful voice assistant with the abilities of ChatGPT
          and DALL-E, providing you the best of both worlds.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: hp(60),
    marginTop: 16,
    
  },

  heading: {
    fontSize: wp(6.5),
    fontWeight: '600',
    color: '#374151',
    marginBottom: 16,
  },

  card1: {
    backgroundColor:'#ADD8E6',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  card2: {
    backgroundColor: '#A7F3D0',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  card3: {
    backgroundColor: '#5cb7f4',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  icon: {
    height: hp(4),
    width: hp(4),
    marginRight: 8,
    resizeMode: 'contain',
  },

  cardTitle: {
    fontSize: wp(4.8),
    fontWeight: '600',
    color: '#374151',
  },

  cardText: {
    fontSize: wp(3.8),
    color: '#4B5563',
    fontWeight: '500',
    lineHeight: 20,
  },
});