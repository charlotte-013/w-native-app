import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React from 'react';
import { TextInput, View } from 'react-native';
import { Theme } from '../../theme';

type InputBoxProps = {
   searchLocationByCity: (city: string) => void
}

const InputBox = ({ searchLocationByCity }: InputBoxProps) => {
   return (
      <View className='relative mt-4 mb-2'>
         <TextInput placeholder='City name' className='bg-white shadow rounded-3xl p-4 ps-14 placeholder:font-bold placeholder:text-secondaryDark' onSubmitEditing={(e) => {
            searchLocationByCity(e.nativeEvent.text)
         }} />
         <MaterialCommunityIcons name='cloud-search-outline' size={24} color={Theme.secondaryDark} className='absolute top-4 left-4' />
      </View>
   )
}

export default InputBox