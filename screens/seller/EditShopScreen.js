import React, { useState } from 'react';
import { ScrollView, Alert, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '../../api/client';
import InputField from '../../components/InputField';
import WowButton from '../../components/WowButton';
import { styles } from '../../styles/globalStyles';

const EditShopScreen = ({ route, navigation }) => {
    const { shop } = route.params;
    const [shopName, setShopName] = useState(shop?.shopName || '');
    const [shopImage, setShopImage] = useState(shop?.shopImage || '');
    const [loading, setLoading] = useState(false);

    const handleSaveShop = async () => {
        if (!shopName) {
            Alert.alert('ผิดพลาด', 'กรุณาใส่ชื่อร้านค้า');
            return;
        }

        setLoading(true);
        try {
            const updatedShopData = {
                shopName,
                shopImage: shopImage || 'https://placehold.co/400x400/8A2BE2/FFFFFF?text=Shop'
            };
            await api.patch(`/shops/${shop.id}`, updatedShopData);

            Alert.alert('สำเร็จ', 'บันทึกข้อมูลร้านค้าเรียบร้อย');
            navigation.goBack(); // กลับไปหน้า Dashboard (ซึ่งจะโหลดข้อมูลใหม่เอง)
        } catch (error) {
            console.error("Failed to update shop", error);
            Alert.alert('ผิดพลาด', 'ไม่สามารถบันทึกข้อมูลได้');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.screen}>
                <Text style={styles.screenLead}>อัปเดตข้อมูลที่ลูกค้าเห็นบนหน้าร้านของคุณ</Text>
                <InputField
                    icon="storefront-outline"
                    placeholder="ชื่อร้านค้า"
                    value={shopName}
                    onChangeText={setShopName}
                />
                <InputField
                    icon="image-outline"
                    placeholder="URL รูปภาพร้านค้า"
                    value={shopImage}
                    onChangeText={setShopImage}
                />
                <WowButton
                    title="บันทึกข้อมูล"
                    onPress={handleSaveShop}
                    loading={loading}
                    style={{ marginTop: 20 }}
                />
            </ScrollView>
        </SafeAreaView>
    );
};

export default EditShopScreen;
