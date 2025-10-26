import React from 'react'
import { Image, ImageSourcePropType, Text, View } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'

type WItemProps = {
   weatherCondition: string;
   day: string;
   temp: number;
   wImage: ImageSourcePropType;
}

const WItem = ({ weatherCondition, day, temp, wImage }: WItemProps) => {

   return (
      <View className='flex-row items-center flex-1 mt-6'>
         <Text className='flex-1 text-purpleDark font-bold text-xl'>{day}</Text>
         <View className='flex-1 flex-row gap-2 items-center justify-center'>
            <Ionicons name="sunny-outline" size={26} color="black" />
            <Image source={wImage} className='w-10 h-10' />
            <Text className='text-lg text-purpleDark font-semibold'>{weatherCondition}</Text>
         </View>
         <Text className='flex-1 text-right text-xl text-purpleDark font-bold'>{temp.toFixed()}</Text>°
      </View>
   )
}

export default WItem