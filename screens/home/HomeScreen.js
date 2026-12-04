import React, { useContext } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../../styles/globalStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../../context/AuthContext';

const HomeScreen = ({ navigation }) => {
  const { user } = useContext(AuthContext);
  const categories = [
    { name: 'แฟชั่น & ความงาม', icon: 'shirt-outline', color: '#AD1457', darkColor: '#880E4F' },
    { name: 'อิเล็กทรอนิกส์ & อุปกรณ์เสริม', icon: 'headset-outline', color: '#1565C0', darkColor: '#0D47A1' },
    { name: 'ของใช้ในบ้าน & ไลฟ์สไตล์', icon: 'home-outline', color: '#2E7D32', darkColor: '#1B5E20' },
    { name: 'อาหาร & เครื่องดื่ม', icon: 'fast-food-outline', color: '#C2410C', darkColor: '#9A3412' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.screen} contentContainerStyle={{ paddingBottom: 24 }}>
          <View style={styles.homeTopRow}>
            <View>
              <Text style={styles.brandMark}>SHOPIT</Text>
              <Text style={styles.homeGreeting} numberOfLines={1}>สวัสดี, {user?.username || 'นักช้อป'}</Text>
            </View>
            <View style={styles.homeAvatar}>
              <Ionicons name="bag-handle-outline" size={23} color="#6652D9" />
            </View>
          </View>

          <LinearGradient colors={['#6652D9', '#4432A8']} style={styles.heroBanner}>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroEyebrow}>SHOP YOUR WAY</Text>
              <Text style={styles.heroTitle}>ช้อปของที่ใช่{'\n'}ในสไตล์ของคุณ</Text>
              <Text style={styles.heroSubtitle}>รวมสินค้าหลากหลายไว้ในที่เดียว</Text>
            </View>
            <View style={styles.heroIconWrap}>
              <Ionicons name="sparkles-outline" size={34} color="#FFFFFF" />
            </View>
          </LinearGradient>

          <Text style={styles.sectionHeading}>เลือกช้อปตามหมวด</Text>
          <Text style={styles.sectionCaption}>ค้นพบสินค้าจากหมวดหมู่ที่คุณชอบ</Text>
          <View style={styles.categoryContainer}>
              {categories.map(cat => (
                  <TouchableOpacity key={cat.name} style={styles.categoryCard} onPress={() => navigation.navigate('ProductList', { category: cat.name })}>
                      <LinearGradient colors={[cat.color, cat.darkColor]} style={styles.categoryGradient}>
                          <View style={styles.categoryIconWrap}>
                            <Ionicons name={cat.icon} size={30} color="#fff" />
                          </View>
                          <Text style={styles.categoryText} numberOfLines={2}>{cat.name}</Text>
                      </LinearGradient>
                  </TouchableOpacity>
              ))}
          </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
