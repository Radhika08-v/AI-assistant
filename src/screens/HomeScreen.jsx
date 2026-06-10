import React, { useState, useEffect } from 'react';
import {
  Text, View, Image, StyleSheet, TouchableOpacity,
  PermissionsAndroid, Platform, NativeModules, NativeEventEmitter,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ScrollView } from 'react-native-gesture-handler';
import Features from '../../src/components/features';
import { dummyMessages } from '../../src/constants/index';
import { fetchAIResponse, generateImage, } from '../api/ai';

const { SpeechModule } = NativeModules;
const speechEmitter = new NativeEventEmitter(SpeechModule);

const HomeScreen = () => {
  const [messages, setMessages] = useState(dummyMessages);
  const [recording, setRecording] = useState(false);
  const [loading, setLoading] = useState(false);

  const requestPermission = async () => {
  if (Platform.OS === 'android') {
    try {
      // Pehle check karo — already granted hai?
      const alreadyGranted = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO
      );
      if (alreadyGranted) return true;

      // Nahi hai toh request karo
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        {
          title: 'Microphone Permission',
          message: 'App needs microphone to record voice',
          buttonPositive: 'Allow',
          buttonNegative: 'Deny',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (error) {
      console.log('Permission error:', error);
      return false;
    }
  }
  return true;
};

  useEffect(() => {
    const resultSub = speechEmitter.addListener('onSpeechResult', async (e) => {
      console.log('You said:', e.text);
      const userText = e.text;
      setRecording(false);

      // User message 
      const userMessage = { role: 'user', content: userText };
      const updatedMessages = [...messages, userMessage];
      setMessages(updatedMessages);
      setLoading(true);

      // Image banana hai ya text?
      const isImageRequest =
        userText.toLowerCase().includes('generate image') ||
        userText.toLowerCase().includes('image banao') ||
        userText.toLowerCase().includes('draw') ||
        userText.toLowerCase().includes('create image');

      if (isImageRequest) {
        const imageUrl = await generateImage(userText);
        if (imageUrl) {
          setMessages(prev => [...prev, { role: 'assistant', content: imageUrl }]);
        }
      } else {
        // Normal text response
        const aiResponse = await fetchAIResponse(
          updatedMessages.map(m => ({ role: m.role, content: m.content }))
        );
        setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
      }

      setLoading(false);
    });

    const errorSub = speechEmitter.addListener('onSpeechError', (e) => {
      console.log('Speech error:', e.error);
      setRecording(false);
    });

    return () => {
      resultSub.remove();
      errorSub.remove();
    };
  }, [messages]);

  const startRecording = async () => {
    const hasPermission = await requestPermission();
    if (!hasPermission) return;
    try {
      SpeechModule.startListening();
      setRecording(true);
    } catch (error) {
      console.log('startRecording error:', error);
      setRecording(false);
    }
  };

  const stopRecording = () => {
    try {
      SpeechModule.stopListening();
    } catch (error) {
      console.log('stopRecording error:', error);
    } finally {
      setRecording(false);
    }
  };

  const clear = () => setMessages([]);

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>

        {/* Bot Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/images/bot.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Features or Messages */}
        {messages.length > 0 ? (
          <View style={{ marginTop: 8 }}>
            <Text style={{ fontSize: wp(5), color: '#374151', fontWeight: '600', marginLeft: 4 }}>
              Assistant
            </Text>
            <View style={{
              height: hp(58), backgroundColor: '#E5E5E5',
              borderRadius: 24, padding: 16, marginTop: 8,
            }}>
              <ScrollView bounces={false} showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingVertical: 16 }}>
                {messages.map((message, index) => {
                  if (message.role === 'assistant') {
                    if (message.content.includes('https') ||(message.content.startsWith('data:image'))) {
                      return (
                        <View key={index} style={{ flexDirection: 'row', justifyContent: 'flex-start', marginBottom: 12 }}>
                          <View style={{ padding: 8, borderRadius: 12, borderTopLeftRadius: 0, backgroundColor: '#79b0f0' }}>
                            <Image source={{ uri: message.content }} resizeMode="contain"
                              style={{ height: wp(60), width: wp(40), borderRadius: 16 }} />
                          </View>
                        </View>
                      );
                    } else {
                      return (
                        <View key={index} style={{
                          width: wp(70), backgroundColor: '#f7faff', padding: 8,
                          borderRadius: 12, borderTopLeftRadius: 0, marginBottom: 12,
                        }}>
                          <Text>{message.content}</Text>
                        </View>
                      );
                    }
                  } else {
                    return (
                      <View key={index} style={{ flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 12 }}>
                        <View style={{
                          width: wp(70), backgroundColor: '#79b0f0', padding: 8,
                          borderRadius: 12, borderTopRightRadius: 0,
                        }}>
                          <Text>{message.content}</Text>
                        </View>
                      </View>
                    );
                  }
                })}

                {/* Loading indicator */}
                {loading && (
                  <View style={{ flexDirection: 'row', justifyContent: 'flex-start', marginBottom: 12 }}>
                    <View style={{
                      backgroundColor: '#f7faff', padding: 8,
                      borderRadius: 12, borderTopLeftRadius: 0,
                    }}>
                      <Text style={{ color: '#888' }}>Wait, I am thinking yrrr...</Text>
                    </View>
                  </View>
                )}
              </ScrollView>
            </View>
          </View>
        ) : (
          <Features />
        )}

        {/* Bottom Buttons */}
        <View style={styles.buttonContainer}>
          {recording && (
            <TouchableOpacity onPress={stopRecording} style={styles.stopButton}>
              <Text style={styles.stopText}>Stop</Text>
            </TouchableOpacity>
          )}

          {recording ? (
            <Image source={require('../../assets/images/voiceLoading.gif')}
              style={styles.micButton} resizeMode="contain" />
          ) : (
            <TouchableOpacity onPress={startRecording} activeOpacity={0.7} disabled={loading}>
              <Image source={require('../../assets/images/recordingIcon.png')}
                style={[styles.micButton, loading && { opacity: 0.4 }]} resizeMode="contain" />
            </TouchableOpacity>
          )}

          {messages.length > 0 && (
            <TouchableOpacity onPress={clear} style={styles.clearButton}>
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>
          )}
        </View>

      </SafeAreaView>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E9D5FF' },
  safeArea: { flex: 1, marginHorizontal: 20 },
  logoContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 10 },
  logo: { height: hp(15), width: hp(15) },
  buttonContainer: {
    flexDirection: 'row', justifyContent: 'center',
    alignItems: 'center', marginTop: 16, height: hp(12),
  },
  micButton: { height: hp(10), width: hp(10), borderRadius: hp(5) },
  stopButton: {
    backgroundColor: '#e21818', paddingHorizontal: 16,
    paddingVertical: 10, borderRadius: 24, position: 'absolute', left: 0,
  },
  stopText: { fontWeight: '600', color: '#fff', fontSize: wp(4) },
  clearButton: {
    backgroundColor: '#d9e6f6', paddingHorizontal: 16,
    paddingVertical: 10, borderRadius: 24, position: 'absolute', right: 0,
  },
  clearText: { fontWeight: '600', fontSize: wp(4) },
});