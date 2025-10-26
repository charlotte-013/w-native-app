import { ImageSourcePropType, View } from 'react-native'
import WItem from './w-item'
import { useWeatherStore } from '../../store/weather-store'
import { DAYS, getWeatherInfoByCode } from '../../utils'
import { ScrollView } from 'react-native-reanimated/lib/typescript/Animated'

export type Weather = {
   day: string,
   weather: string,
   temp: number,
   wImage: ImageSourcePropType
}

// const dummyWeathers: Weather[] = [
//    {
//       day: "Mon",
//       weather: "Cloudy",
//       temp: "26°"
//    },
//    {
//       day: "Tue",
//       weather: "Rainy",
//       temp: "25°"
//    },
//    {
//       day: "Wed",
//       weather: "Sunny",
//       temp: "27°"
//    },
//    {
//       day: "Thu",
//       weather: "Cloudy",
//       temp: "26°"
//    },
//    {
//       day: "Fri",
//       weather: "Sunny",
//       temp: "27°"
//    },
//    {
//       day: "Sat",
//       weather: "Cloudy",
//       temp: "26°"
//    },
//    {
//       day: "Sun",
//       weather: "Sunny",
//       temp: "27°"
//    }
// ]

const WList = () => {
   const dailyForecast = useWeatherStore((state) => state.daily);

   return (
      <ScrollView>
         <View className='flex-1'>
            {dailyForecast.weathercode.map((code, index) => {
               const temperature = dailyForecast.temperature_2m_max[index];
               const date = new Date(dailyForecast.time[index]);
               const dayOfWeek = DAYS[date.getDay()];
               const condition = getWeatherInfoByCode(code)?.label;
               const img = getWeatherInfoByCode(code)?.image;
               return (
                  <WItem key={index} temp={temperature} day={dayOfWeek} weatherCondition={condition!} wImage={img} />
               )
            })}
         </View>
      </ScrollView>
   )
}

export default WList