import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import "./global.css"
import AppNavigation from './src/navigation/index';
import {SafeAreaView} from 'react-native-safe-area-context';
const App = () => {
  return (
   <AppNavigation/>
  )
}
export default App

const styles = StyleSheet.create({})