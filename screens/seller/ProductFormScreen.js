import React, { useState } from 'react';
import { ScrollView, View, Text, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import api from '../../api/client';
import InputField from '../../components/InputField';
import WowButton from '../../components/WowButton';
import { styles } from '../../styles/globalStyles';

const ProductFormScreen = ({ route, navigation }) => {
    const { shopId, product } = route.params;
    const isEditing = !!product;

    const [name, setName] = useState(product?.name || '');
    const [price, setPrice] = useState(product?.price.toString() || '');
    const [category, setCategory] = useState(product?.category || '');
    const [image, setImage] = useState(product?.image || 'https://placehold.co/400x400/cccccc/000000?text=Product');
    const [description, setDescription] = useState(product?.description || '');
    
    const categories = ['แฟชั่น & ความงาม', 'อิเล็กทรอนิกส์ & อุปกรณ์เสริม', 'ของใช้ในบ้าน & ไลฟ์สไตล์', 'อาหาร & เครื่องดื่ม'];
    
    const handleSubmit = async () => {
        if (!name || !price || !category || !image || !description) {
            Alert.alert('ข้อมูลไม่ครบ', 'กรุณากรอกข้อมูลสินค้าให้ครบถ้วน');
            return;
        }

        // **[จุดที่แก้ไข]** เพิ่มการตรวจสอบราคา (Price Validation)
        const numericPrice = parseFloat(price);
        if (isNaN(numericPrice) || numericPrice <= 0) {
            Alert.alert('ราคาไม่ถูกต้อง', 'กรุณาใส่ราคาเป็นตัวเลขที่มากกว่า 0');
            return;
        }

        const productData = {
            shopId,
            name,
            price: numericPrice, // ใช้ค่าที่แปลงแล้ว
            category,
            image,
            description
        };

        try {
            if (isEditing) {
                await api.put(`/products/${product.id}`, productData);
                Alert.alert('สำเร็จ', 'แก้ไขข้อมูลสินค้าเรียบร้อย');
            } else {
                await api.post('/products', productData);
                Alert.alert('สำเร็จ', 'เพิ่มสินค้าใหม่เรียบร้อย');
            }
            navigation.goBack();
        } catch(e) { console.error(e) }
    };
    
    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.screen}>
                <Text style={styles.screenLead}>เพิ่มรายละเอียดให้ครบ เพื่อให้ลูกค้าเลือกซื้อสินค้าได้ง่ายขึ้น</Text>
                <InputField icon="cube-outline" placeholder="ชื่อสินค้า" value={name} onChangeText={setName} />
                <InputField icon="cash-outline" placeholder="ราคา" value={price} onChangeText={setPrice} keyboardType="numeric"/>
                <InputField icon="image-outline" placeholder="URL รูปภาพสินค้า" value={image} onChangeText={setImage} />
                <InputField icon="document-text-outline" placeholder="รายละเอียดสินค้า" value={description} onChangeText={setDescription} />

                <Text style={styles.subHeaderTitle}>หมวดหมู่</Text>
                 {categories.map(cat => (
                    <TouchableOpacity key={cat} style={[styles.categorySelectItem, category === cat && styles.categorySelectItemActive]} onPress={() => setCategory(cat)}>
                        <Ionicons name={category === cat ? 'radio-button-on' : 'radio-button-off'} size={20} color="#6652D9" />
                        <Text style={styles.categorySelectLabel}>{cat}</Text>
                    </TouchableOpacity>
                ))}
                
                <WowButton title={isEditing ? "บันทึกการแก้ไข" : "เพิ่มสินค้า"} onPress={handleSubmit} style={{marginTop: 20}}/>
            </ScrollView>
        </SafeAreaView>
    );
};

export default ProductFormScreen;
