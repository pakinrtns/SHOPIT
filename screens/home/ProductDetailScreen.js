import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Image, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import api from '../../api/client';
import WowButton from '../../components/WowButton';
import { styles } from '../../styles/globalStyles';

const ProductDetailScreen = ({ route, navigation }) => {
    const { productId } = route.params;
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const fetchedProduct = await api.get(`/products/${productId}`);
                const shop = await api.get(`/shops/${fetchedProduct.shopId}`);
                setProduct({ ...fetchedProduct, shopName: shop.shopName });
            } catch(e) { console.error(e); }
            finally { setLoading(false); }
        };
        fetchProduct();
    }, [productId]);

    if (loading) {
        return <SafeAreaView style={styles.container}><ActivityIndicator size="large" color="#6652D9" /></SafeAreaView>;
    }
    
    if (!product) {
        return <SafeAreaView style={styles.container}><Text>ไม่พบข้อมูลสินค้า</Text></SafeAreaView>;
    }


    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.screen}>
                <Image source={{ uri: product.image }} style={styles.detailImage} />
                <View style={styles.detailContent}>
                    <Text style={styles.detailName}>{product.name}</Text>
                    <Text style={styles.detailShop}>
                        <Ionicons name="storefront-outline" size={16} color="#817C91" /> {product.shopName}
                    </Text>
                    <View style={styles.detailPricePanel}>
                        <Text style={styles.detailPriceCaption}>ราคาสินค้า</Text>
                        <Text style={styles.detailPrice}>{Number(product.price || 0).toLocaleString('th-TH')} บาท</Text>
                    </View>
                    <Text style={styles.detailSectionTitle}>รายละเอียดสินค้า</Text>
                    <Text style={styles.detailDescription}>{product.description}</Text>
                </View>
            </ScrollView>
             <View style={styles.bottomBar}>
                <WowButton 
                    title="สั่งซื้อ" 
                    iconName="cart-outline" 
                    onPress={() => navigation.navigate('Checkout', { product: product })} 
                    style={{ marginTop: 0 }}
                />
            </View>
        </SafeAreaView>
    );
};

export default ProductDetailScreen;
