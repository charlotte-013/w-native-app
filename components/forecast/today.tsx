import React, { useEffect, useState } from 'react'
import { Image, Text, View } from 'react-native'
import { useWeatherStore } from '../../store/weather-store'
import { WeatherDetail } from '../home/content';
import { getWeatherInfoByCode } from '../../utils';

const Today = () => {
   const weatherCode = useWeatherStore((state) => state.current_weather.weathercode);
   const temperature = useWeatherStore((state) => state.current_weather.temperature);
   const [weatherDetail, setWeatherDetail] = useState<WeatherDetail>();

   useEffect(() => {
      setWeatherDetail(getWeatherInfoByCode(weatherCode))
   }, [weatherDetail]);

   return (
      <View className='flex-row justify-between mt-2'>
         <Image source={weatherDetail?.image} className="w-40 h-40" />
         <View>
            <Text className='text-xl font-bold'>Today</Text>
            <View className='relative'>
               <Text className='text-8xl font-bold text-purpleDark'>{temperature.toFixed()}</Text>
               <Text className='text-6xl font-bold text-purpleDark absolute top-[-8] right-0'>°</Text>
            </View>
            <Text className='text-xl text-secondaryDark font-bold'>{weatherDetail?.label}</Text>
         </View>
      </View>
   )
}

export default Today;