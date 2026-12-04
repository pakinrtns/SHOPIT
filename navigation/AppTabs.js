import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { palette } from '../styles/globalStyles';

// Import Navigators for each tab
import HomeStack from './HomeStack';
import ProfileStack from './ProfileStack';
// **[การแก้ไข]** import OrdersStack ที่เราสร้างขึ้นมาใหม่
import OrdersStack from './OrdersStack'; 

const Tab = createBottomTabNavigator();

const AppTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: palette.border,
          height: 80,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          let label;

          if (route.name === 'HomeStack') {
            iconName = focused ? 'home' : 'home-outline';
            label = 'หน้าแรก';
          } else if (route.name === 'OrdersStack') {
            iconName = focused ? 'receipt' : 'receipt-outline';
            label = 'คำสั่งซื้อ';
          } else if (route.name === 'ProfileStack') {
            iconName = focused ? 'person' : 'person-outline';
            label = 'ฉัน';
          }

          const iconColor = focused ? palette.primary : palette.muted;

          return (
            <View style={{ alignItems: 'center', justifyContent: 'center', minWidth: 74 }}>
              <View style={{ width: 52, height: 29, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: focused ? palette.primaryTint : 'transparent' }}>
                <Ionicons name={iconName} size={21} color={iconColor} />
              </View>
              <Text style={{ color: iconColor, fontSize: 11, fontWeight: focused ? '800' : '600', marginTop: 3 }}>
                {label}
              </Text>
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="HomeStack" component={HomeStack} />
      {/* **[การแก้ไข]** เปลี่ยน component ให้เป็น OrdersStack ที่ import มาใหม่ */}
      <Tab.Screen name="OrdersStack" component={OrdersStack} />
      <Tab.Screen name="ProfileStack" component={ProfileStack} />
    </Tab.Navigator>
  );
};

export default AppTabs;
