import React from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainTabParamList, RootStackParamList, User } from '../types';
import { Button } from '../components/Button';

type ProfileScreenNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Profile'>,
  NativeStackNavigationProp<RootStackParamList>
>;

interface Props {
  navigation: ProfileScreenNavigationProp;
}

// Mock user data
const mockUser: User = {
  id: '1',
  email: 'user@example.com',
  name: 'สมชาย ใจดี',
  phone: '081-234-5678',
};

export const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const handleLogout = () => {
    Alert.alert(
      'ออกจากระบบ',
      'คุณต้องการออกจากระบบหรือไม่?',
      [
        {
          text: 'ยกเลิก',
          style: 'cancel',
        },
        {
          text: 'ออกจากระบบ',
          style: 'destructive',
          onPress: () => {
            // Navigate back to login screen
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          },
        },
      ]
    );
  };

  const handleEditProfile = () => {
    Alert.alert('แก้ไขโปรไฟล์', 'ฟีเจอร์นี้กำลังพัฒนา');
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="px-6 pt-8 pb-6">
        {/* Profile Header */}
        <View className="bg-white rounded-2xl p-6 mb-6 shadow-sm items-center">
          <View className="w-24 h-24 bg-blue-600 rounded-full items-center justify-center mb-4">
            <Text className="text-white text-3xl font-bold">
              {mockUser.name.charAt(0)}
            </Text>
          </View>
          <Text className="text-2xl font-bold text-gray-800 mb-1">
            {mockUser.name}
          </Text>
          <Text className="text-gray-600 text-base">{mockUser.email}</Text>
        </View>

        {/* Profile Information */}
        <View className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            ข้อมูลส่วนตัว
          </Text>

          <View className="border-b border-gray-200 pb-4 mb-4">
            <Text className="text-sm text-gray-600 mb-1">ชื่อ-นามสกุล</Text>
            <Text className="text-base text-gray-800">{mockUser.name}</Text>
          </View>

          <View className="border-b border-gray-200 pb-4 mb-4">
            <Text className="text-sm text-gray-600 mb-1">อีเมล</Text>
            <Text className="text-base text-gray-800">{mockUser.email}</Text>
          </View>

          {mockUser.phone && (
            <View className="pb-2">
              <Text className="text-sm text-gray-600 mb-1">เบอร์โทรศัพท์</Text>
              <Text className="text-base text-gray-800">{mockUser.phone}</Text>
            </View>
          )}
        </View>

        {/* Actions */}
        <View className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            การตั้งค่า
          </Text>

          <Button
            title="แก้ไขโปรไฟล์"
            onPress={handleEditProfile}
            variant="secondary"
            className="mb-3"
          />

          <Button
            title="เปลี่ยนรหัสผ่าน"
            onPress={() => Alert.alert('เปลี่ยนรหัสผ่าน', 'ฟีเจอร์นี้กำลังพัฒนา')}
            variant="secondary"
          />
        </View>

        {/* Logout Button */}
        <View className="bg-white rounded-2xl p-6 shadow-sm">
          <Button
            title="ออกจากระบบ"
            onPress={handleLogout}
            variant="danger"
          />
        </View>
      </View>
    </ScrollView>
  );
};
