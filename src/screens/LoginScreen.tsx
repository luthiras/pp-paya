import React, { useState } from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

type LoginScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Login'
>;

interface Props {
  navigation: LoginScreenNavigationProp;
}

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('ข้อผิดพลาด', 'กรุณากรอกอีเมลและรหัสผ่าน');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('ข้อผิดพลาด', 'กรุณากรอกอีเมลให้ถูกต้อง');
      return;
    }

    // Simulate login
    Alert.alert('สำเร็จ', 'เข้าสู่ระบบสำเร็จ', [
      {
        text: 'ตกลง',
        onPress: () => navigation.navigate('Main'),
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 justify-center px-6">
          {/* Header */}
          <View className="items-center mb-12">
            <Text className="text-4xl font-bold text-blue-600 mb-2">
              PP Paya
            </Text>
            <Text className="text-gray-600 text-base">
              ยินดีต้อนรับกลับมา
            </Text>
          </View>

          {/* Form */}
          <View className="mb-6">
            <Input
              label="อีเมล"
              value={email}
              onChangeText={setEmail}
              placeholder="กรุณากรอกอีเมล"
              keyboardType="email-address"
            />

            <Input
              label="รหัสผ่าน"
              value={password}
              onChangeText={setPassword}
              placeholder="กรุณากรอกรหัสผ่าน"
              secureTextEntry
            />
          </View>

          {/* Login Button */}
          <Button
            title="เข้าสู่ระบบ"
            onPress={handleLogin}
            variant="primary"
          />

          {/* Footer */}
          <View className="mt-8 items-center">
            <Text className="text-gray-600 text-sm">
              ยังไม่มีบัญชี?{' '}
              <Text className="text-blue-600 font-semibold">สมัครสมาชิก</Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
