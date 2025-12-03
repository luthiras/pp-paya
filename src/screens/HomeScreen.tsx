import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { MainTabParamList, User } from '../types';
import { Button } from '../components/Button';

type HomeScreenNavigationProp = BottomTabNavigationProp<
  MainTabParamList,
  'Home'
>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

// Mock user data
const mockUser: User = {
  id: '1',
  email: 'user@example.com',
  name: 'สมชาย ใจดี',
  phone: '081-234-5678',
};

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="px-6 pt-8 pb-6">
        {/* Welcome Section */}
        <View className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <Text className="text-2xl font-bold text-gray-800 mb-2">
            สวัสดี, {mockUser.name}! 👋
          </Text>
          <Text className="text-gray-600 text-base">
            ยินดีต้อนรับสู่แอปพลิเคชัน PP Paya
          </Text>
        </View>

        {/* User Info Card */}
        <View className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            ข้อมูลผู้ใช้
          </Text>

          <View className="mb-3">
            <Text className="text-sm text-gray-600 mb-1">อีเมล</Text>
            <Text className="text-base text-gray-800">{mockUser.email}</Text>
          </View>

          <View className="mb-3">
            <Text className="text-sm text-gray-600 mb-1">ชื่อ</Text>
            <Text className="text-base text-gray-800">{mockUser.name}</Text>
          </View>

          {mockUser.phone && (
            <View>
              <Text className="text-sm text-gray-600 mb-1">เบอร์โทรศัพท์</Text>
              <Text className="text-base text-gray-800">{mockUser.phone}</Text>
            </View>
          )}
        </View>

        {/* Quick Actions */}
        <View className="bg-white rounded-2xl p-6 shadow-sm">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            เมนูด่วน
          </Text>

          <Button
            title="ไปยังโปรไฟล์"
            onPress={() => navigation.navigate('Profile')}
            variant="primary"
            className="mb-3"
          />

          <Button
            title="ตั้งค่า"
            onPress={() => {}}
            variant="secondary"
          />
        </View>
      </View>
    </ScrollView>
  );
};
