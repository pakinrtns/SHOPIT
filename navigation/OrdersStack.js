import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OrdersScreen from '../screens/orders/OrdersScreen';

const Stack = createNativeStackNavigator();

// สร้าง Stack Navigator สำหรับหน้า Orders โดยเฉพาะ
const OrdersStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false, // เราจะใช้ Header ที่สร้างเองในหน้า OrdersScreen
    }}
  >
    <Stack.Screen 
      name="Orders" 
      component={OrdersScreen} 
    />
  </Stack.Navigator>
);

export default OrdersStack;