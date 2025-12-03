# PP Paya - React Native Mobile App

แอปพลิเคชันมือถือที่สร้างด้วย React Native, Expo และ TypeScript พร้อมระบบนำทางแบบ Bottom Tabs และรองรับภาษาไทย

## 🚀 เทคโนโลยีที่ใช้

- **React Native** - Framework สำหรับสร้างแอปมือถือ
- **Expo** - Platform สำหรับพัฒนา React Native
- **TypeScript** - Type-safe JavaScript
- **React Navigation** - ระบบนำทาง (Bottom Tabs)
- **NativeWind** - Tailwind CSS สำหรับ React Native
- **React Native Reanimated** - Animation library

## 📱 ฟีเจอร์หลัก

### หน้าจอต่างๆ

1. **หน้าเข้าสู่ระบบ (LoginScreen)**
   - ฟอร์มกรอกอีเมลและรหัสผ่าน
   - ตรวจสอบความถูกต้องของข้อมูล
   - รองรับภาษาไทย
   - UI/UX ที่สวยงามและทันสมัย

2. **หน้าหลัก (HomeScreen)**
   - ข้อความต้อนรับผู้ใช้
   - แสดงข้อมูลผู้ใช้
   - เมนูด่วนสำหรับการนำทาง
   - การ์ดแสดงข้อมูล

3. **หน้าโปรไฟล์ (ProfileScreen)**
   - แสดงข้อมูลโปรไฟล์ผู้ใช้
   - ปุ่มแก้ไขโปรไฟล์
   - ปุ่มเปลี่ยนรหัสผ่าน
   - ปุ่มออกจากระบบ

### คอมโพเนนต์ที่ใช้ซ้ำได้

- **Button** - ปุ่มที่ปรับแต่งได้ (primary, secondary, danger)
- **Input** - ช่องกรอกข้อมูลพร้อม label

## 📁 โครงสร้างโปรเจค

```
pp-paya/
├── src/
│   ├── components/
│   │   ├── Button.tsx          # คอมโพเนนต์ปุ่ม
│   │   └── Input.tsx           # คอมโพเนนต์ช่องกรอกข้อมูล
│   ├── screens/
│   │   ├── LoginScreen.tsx     # หน้าเข้าสู่ระบบ
│   │   ├── HomeScreen.tsx      # หน้าหลัก
│   │   └── ProfileScreen.tsx   # หน้าโปรไฟล์
│   ├── navigation/
│   │   └── AppNavigator.tsx    # ตั้งค่าการนำทาง
│   └── types/
│       └── index.ts            # TypeScript types
├── assets/                      # ไฟล์รูปภาพและทรัพยากร
├── App.tsx                      # Entry point
├── app.json                     # Expo configuration
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.js           # Tailwind configuration
├── babel.config.js              # Babel configuration
└── package.json                 # Dependencies
```

## 🛠️ การติดตั้งและเริ่มใช้งาน

### ข้อกำหนดเบื้องต้น

- Node.js (เวอร์ชัน 18 ขึ้นไป)
- npm หรือ yarn
- Expo Go app บนมือถือ (สำหรับทดสอบ)

### ขั้นตอนการติดตั้ง

1. **ติดตั้ง Dependencies**

```bash
npm install
```

หรือใช้ yarn:

```bash
yarn install
```

2. **เริ่มต้นใช้งาน Expo**

```bash
npm start
```

หรือ:

```bash
npx expo start
```

3. **รันบนอุปกรณ์**

   - **iOS**: กด `i` หรือสแกน QR code ด้วย Camera app
   - **Android**: กด `a` หรือสแกน QR code ด้วย Expo Go app
   - **Web**: กด `w` เพื่อเปิดบน browser

### คำสั่งอื่นๆ

```bash
# รันบน Android
npm run android

# รันบน iOS (macOS เท่านั้น)
npm run ios

# รันบน Web
npm run web
```

## 🎨 การปรับแต่ง UI

โปรเจคนี้ใช้ **NativeWind** ซึ่งเป็น Tailwind CSS สำหรับ React Native คุณสามารถใช้ Tailwind classes ได้เลย:

```tsx
<View className="flex-1 bg-blue-500 p-4">
  <Text className="text-white text-xl font-bold">Hello!</Text>
</View>
```

## 📝 TypeScript Types

Types ทั้งหมดถูกกำหนดไว้ใน `src/types/index.ts` รวมถึง:

- Navigation types
- User types
- Component props types
- Auth types

## 🔐 การทำงานของแอป

1. ผู้ใช้เริ่มต้นที่หน้า **LoginScreen**
2. กรอกข้อมูลและกดเข้าสู่ระบบ
3. ถูกนำทางไปยัง **Main Tabs** (Home และ Profile)
4. สามารถสลับระหว่าง tabs ได้จาก bottom navigation
5. กดออกจากระบบที่หน้า Profile เพื่อกลับไปหน้า Login

## 🌐 การรองรับภาษาไทย

- UI ทั้งหมดใช้ภาษาไทย
- รองรับการแสดงผลฟอนต์ไทย
- ข้อความแจ้งเตือนเป็นภาษาไทย

## 📦 Dependencies หลัก

- `expo`: ~52.0.11
- `react-native`: 0.76.5
- `@react-navigation/native`: ^6.1.9
- `@react-navigation/bottom-tabs`: ^6.5.11
- `nativewind`: ^2.0.11
- `typescript`: ^5.3.3

## 🤝 การพัฒนาต่อ

### เพิ่มหน้าจอใหม่

1. สร้างไฟล์ใน `src/screens/NewScreen.tsx`
2. เพิ่ม type ใน `src/types/index.ts`
3. อัพเดท navigation ใน `src/navigation/AppNavigator.tsx`

### เพิ่ม Component ใหม่

1. สร้างไฟล์ใน `src/components/NewComponent.tsx`
2. กำหนด Props type ใน `src/types/index.ts`
3. Export และใช้งานใน screens

## 📄 License

MIT

## 👨‍💻 ผู้พัฒนา

สร้างด้วย ❤️ โดยใช้ React Native และ Expo

---

**หมายเหตุ**: โปรเจคนี้เป็น template พื้นฐาน คุณสามารถปรับแต่งและเพิ่มฟีเจอร์ได้ตามต้องการ
