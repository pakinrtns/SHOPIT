import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProfileScreen from '../screens/profile/ProfileScreen';
import MyAddressesScreen from '../screens/profile/MyAddressesScreen';
import AddAddressScreen from '../screens/profile/AddAddressScreen';
import MyShopScreen from '../screens/seller/MyShopScreen';
import CreateShopScreen from '../screens/seller/CreateShopScreen';
import SellerDashboardScreen from '../screens/seller/SellerDashboardScreen';
import ProductFormScreen from '../screens/seller/ProductFormScreen';
// **[จุดที่เพิ่ม]** import 2 หน้าใหม่
import EditProfileScreen from '../screens/profile/EditProfileScreen';
import EditShopScreen from '../screens/seller/EditShopScreen';
import { palette } from '../styles/globalStyles';

const Stack = createNativeStackNavigator();

const ProfileStack = () => (
    <Stack.Navigator screenOptions={{ 
        headerStyle: { backgroundColor: palette.background },
        headerTintColor: palette.text,
        headerTitleStyle: { fontWeight: '800', fontSize: 17, color: palette.text },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: palette.background },
        headerBackTitleVisible: false,
    }}>
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="MyAddresses" component={MyAddressesScreen} options={{ title: 'ที่อยู่ของฉัน' }} />
        <Stack.Screen name="AddAddress" component={AddAddressScreen} options={{ title: 'เพิ่มที่อยู่ใหม่' }}/>
        <Stack.Screen name="MyShop" component={MyShopScreen} options={{ headerShown: false }}/>
        <Stack.Screen name="CreateShop" component={CreateShopScreen} options={{ title: 'สร้างร้านค้า' }}/>
        <Stack.Screen name="SellerDashboard" component={SellerDashboardScreen} options={{ title: 'แดชบอร์ดร้านค้า' }}/>
        <Stack.Screen name="ProductForm" component={ProductFormScreen} options={{ title: 'จัดการสินค้า' }}/>
        {/* **[จุดที่เพิ่ม]** เพิ่ม Screen สำหรับหน้าแก้ไข */}
        <Stack.Screen name="EditProfile" component={EditProfileScreen} options={{ title: 'แก้ไขข้อมูลส่วนตัว' }}/>
        <Stack.Screen name="EditShop" component={EditShopScreen} options={{ title: 'แก้ไขข้อมูลร้านค้า' }}/>
    </Stack.Navigator>
);

export default ProfileStack;
