import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import api from '../../api/client';
import { styles } from '../../styles/globalStyles';

// ตรวจสอบให้แน่ใจว่าชื่อไฟล์ของคุณคือ "ProductListScreen.js" ตรงตามนี้
const ProductListScreen = ({ route, navigation }) => {
    const { category } = route.params;
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // ตั้งค่าหัวข้อของหน้าจอให้เป็นชื่อหมวดหมู่
        navigation.setOptions({ title: category });

        const fetchProducts = async () => {
            setLoading(true);
            try {
                // ใช้ encodeURIComponent เพื่อป้องกันปัญหาจากตัวอักษรพิเศษ เช่น '&'
                const fetchedProducts = await api.get(`/products?category=${encodeURIComponent(category)}`);
                setProducts(fetchedProducts);
            } catch (error) {
                console.error("Failed to fetch products:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [category]);

    const renderProduct = ({ item }) => (
        <TouchableOpacity style={styles.productCard} onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}>
             <Image source={{ uri: item.image }} style={styles.productImage} />
            <View style={styles.productInfo}>
                <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.productPrice}>฿{Number(item.price || 0).toLocaleString('th-TH')}</Text>
                {/* หากสินค้ามีชื่อร้านค้า ก็จะแสดงผล */}
                {item.shopName && <Text style={styles.productShop}>{item.shopName}</Text>}
            </View>
        </TouchableOpacity>
    );

    if (loading) {
        return <View style={styles.centerContainer}><ActivityIndicator size="large" color="#6652D9" /></View>;
    }

    return (
        <View style={styles.screenContainer}>
            <FlatList
                data={products}
                renderItem={renderProduct}
                keyExtractor={item => item.id.toString()}
                numColumns={2}
                columnWrapperStyle={{ justifyContent: 'space-between' }}
                ListHeaderComponent={(
                    <View style={styles.listIntro}>
                        <Text style={styles.listIntroTitle}>สินค้าทั้งหมด</Text>
                        <Text style={styles.listIntroCount}>{products.length} รายการ</Text>
                    </View>
                )}
                ListEmptyComponent={
                    <View style={styles.centerContainer}>
                        <Ionicons name="search-outline" size={44} color="#B6B1C4" />
                        <Text style={styles.emptyText}>ไม่พบสินค้าในหมวดหมู่นี้</Text>
                    </View>
                }
                contentContainerStyle={{ flexGrow: 1, paddingVertical: 8, paddingHorizontal: 14, paddingBottom: 24 }}
            />
        </View>
    );
};

// **สำคัญมาก:** ต้องมีบรรทัดนี้เพื่อส่งออก Component ไปให้ไฟล์อื่นเรียกใช้
export default ProductListScreen;
