import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/home/HomeScreen';
// **สำคัญ:** import ให้ถูกต้องตามนี้
import ProductListScreen from '../screens/home/ProductListScreen'; 
import ProductDetailScreen from '../screens/home/ProductDetailScreen';
import CheckoutScreen from '../screens/home/CheckoutScreen';
import OrderSuccessScreen from '../screens/home/OrderSuccessScreen';
import { palette } from '../styles/globalStyles';

const Stack = createNativeStackNavigator();

const HomeStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: palette.background },
      headerTintColor: palette.text,
      headerTitleStyle: { fontWeight: '800', fontSize: 17, color: palette.text },
      headerShadowVisible: false,
      contentStyle: { backgroundColor: palette.background },
      headerBackTitleVisible: false,
    }}
  >
    <Stack.Screen 
      name="Home" 
      component={HomeScreen} 
      options={{ title: 'หน้าแรก', headerShown: false }} 
    />
    <Stack.Screen
      name="ProductList"
      // **สำคัญ:** ใช้ Component ที่ import เข้ามาตรงนี้
      component={ProductListScreen}
      // title จะถูกตั้งค่าแบบไดนามิกใน Component เอง
    />
    <Stack.Screen
      name="ProductDetail"
      component={ProductDetailScreen}
      options={{ title: 'รายละเอียดสินค้า' }}
    />
    <Stack.Screen
      name="Checkout"
      component={CheckoutScreen}
      options={{ title: 'ชำระเงิน' }}
    />
    <Stack.Screen
      name="OrderSuccess"
      component={OrderSuccessScreen}
      options={{ headerShown: false }} // ซ่อน Header ในหน้าสำเร็จ
    />
  </Stack.Navigator>
);

export default HomeStack;
