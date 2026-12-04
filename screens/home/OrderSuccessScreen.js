import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';

import WowButton from '../../components/WowButton';
import { styles } from '../../styles/globalStyles';

const OrderSuccessScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={['#F7F6FA', '#EFECFF']} style={styles.centeredView}>
        <View style={styles.successIconWrap}>
          <Ionicons name="checkmark-circle" size={68} color="#16865B" />
        </View>
        <Text style={styles.successTitle}>สั่งซื้อสำเร็จ!</Text>
        <Text style={styles.successSubtitle}>
          ขอบคุณที่ซื้อสินค้ากับเรา!
          คุณสามารถติดตามการจัดส่งได้ที่หน้าคำสั่งซื้อ
        </Text>

        <View style={{ width: '80%', marginTop: 20 }}>
          <WowButton
            title="ไปที่หน้าคำสั่งซื้อ"
            onPress={() => navigation.navigate('OrdersStack', { screen: 'Orders' })}
            style={{ marginTop: 0 }}
          />
        </View>

        <View style={{ width: '80%', marginTop: 10 }}>
          <WowButton
            title="กลับไปหน้าแรก"
            onPress={() => navigation.popToTop()}
            secondary
            style={{ marginTop: 0 }}
          />
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default OrderSuccessScreen;
