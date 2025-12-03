import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { InputProps } from '../types';

export const Input: React.FC<InputProps> = ({
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  className = '',
  label,
}) => {
  return (
    <View className={`mb-4 ${className}`}>
      {label && (
        <Text className="text-gray-700 text-sm font-medium mb-2">{label}</Text>
      )}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        className="border border-gray-300 rounded-lg px-4 py-3 text-base bg-white"
        placeholderTextColor="#9CA3AF"
      />
    </View>
  );
};
