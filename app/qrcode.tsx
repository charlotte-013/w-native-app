import React from 'react'
import { StatusBar } from 'expo-status-bar'
import { ImageBackground, Platform, SafeAreaView, Text, View, Image } from 'react-native'

const QrCode = () => {
   return (
      <SafeAreaView style={{ paddingTop: Platform.OS === 'android' ? 24 : 0 }} className='bg-white'>
         <ImageBackground source={require('../assets/bg.jpg')} className='w-full h-full' blurRadius={6}>
            <View className='px-8 items-center justify-center flex-1'>
               <Image source={require('../assets/scan-me.png')} className='w-60 h-60'/>             
            </View>
            <Text className='my-10 text-center text-secondaryDark text-sm'>Demo Weather App - Charlotte Oo</Text>
            <StatusBar style='dark' />
         </ImageBackground>
      </SafeAreaView>
   )
}

export default QrCode