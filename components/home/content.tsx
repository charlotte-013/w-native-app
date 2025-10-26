import React, { useEffect, useState } from 'react'
import { Image, Text, View } from 'react-native'
import { getWeatherInfoByCode } from '../../utils'
import { useWeatherStore } from '../../store/weather-store'


export type WeatherDetail = {
   codes: number[]
   label: string
   image: any
}

const Content = () => {
   const current_weather = useWeatherStore((state) => state.current_weather);
   const [weatherDetail, setWeatherDetail] = useState<WeatherDetail>();

   useEffect(() => {
      setWeatherDetail(getWeatherInfoByCode(current_weather.weathercode))
   }, [current_weather.weathercode]);

   return (
      <View className='justify-center items-center mt-4 mb-2'>
         <Image source={weatherDetail?.image!} className='w-60 h-60' />
         <View className='relative mt-2'>
            <Text className='text-9xl font-extrabold'>{current_weather.temperature}</Text>
            <Text className='text-7xl absolute top-[-14] right-[-20]'>°</Text>
         </View>
         <Text className='text-2xl font-medium text-secondaryDark'>{weatherDetail?.label}</Text>
      </View>
   )
}

export default Content