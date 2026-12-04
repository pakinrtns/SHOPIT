import React, { useState, useContext } from 'react';
import { View, Alert, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../../context/AuthContext';
import api from '../../api/client';
import InputField from '../../components/InputField';
import WowButton from '../../components/WowButton';
import { styles } from '../../styles/globalStyles';

const CreateShopScreen = ({ navigation }) => {
    const { user } = useContext(AuthContext);
    const [shopName, setShopName] = useState('');
    const [shopImage, setShopImage] = useState('https://placehold.co/400x400/8A2BE2/FFFFFF?text=Shop');

    const handleCreateShop = async () => {
        if (!shopName) {
            Alert.alert('ผิดพลาด', 'กรุณาใส่ชื่อร้านค้า');
            return;
        }
        try {
            const newShop = await api.post('/shops', {
                userId: user.id,
                shopName,
                shopImage
            });
            Alert.alert('สำเร็จ', 'สมัครบัญชีผู้ขายเสร็จสิ้น');
            navigation.replace('SellerDashboard', { shop: newShop });
        } catch (error) {
            console.error("Failed to create shop", error);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.screen}>
                <Text style={styles.screenLead}>ตั้งชื่อร้านและเพิ่มรูป เพื่อเริ่มลงขายสินค้าของคุณ</Text>
                <InputField icon="storefront" placeholder="ชื่อร้านค้า" value={shopName} onChangeText={setShopName} />
                <InputField icon="image" placeholder="URL รูปภาพร้านค้า" value={shopImage} onChangeText={setShopImage} />
                <WowButton title="สร้างร้านค้า" onPress={handleCreateShop} style={{marginTop: 20}}/>
            </View>
        </SafeAreaView>
    );
};

export default CreateShopScreen;
