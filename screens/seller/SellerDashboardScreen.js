import React, { useState, useCallback } from 'react';
import { View, Text, SectionList, Image, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import api from '../../api/client';
import WowButton from '../../components/WowButton';
import { styles } from '../../styles/globalStyles';

const SellerDashboardScreen = ({ route, navigation }) => {
    const [currentShop, setCurrentShop] = useState(route.params.shop);
    const [products, setProducts] = useState([]);
    const [shopOrders, setShopOrders] = useState([]);
    const [sales, setSales] = useState(0);
    const [loading, setLoading] = useState(true);

    const fetchDashboardData = useCallback(async () => {
        if (!currentShop?.id) return;
        setLoading(true);
        try {
            const freshShopData = await api.get(`/shops/${currentShop.id}`);
            setCurrentShop(freshShopData);

            const shopProducts = await api.get(`/products?shopId=${currentShop.id}`);
            setProducts(shopProducts);
            
            const allOrders = await api.get('/orders');
            const filteredShopOrders = allOrders.filter(order =>
                order.productSnapshot?.shopId === currentShop.id ||
                shopProducts.some(p => p.id === order.productId)
            );
            
            const productsMap = new Map(shopProducts.map(p => [p.id, p]));
            const combinedOrders = filteredShopOrders.map(order => {
                const currentProduct = productsMap.get(order.productId);
                return {
                    ...order,
                    product: order.productSnapshot
                        ? { ...(currentProduct || {}), ...order.productSnapshot }
                        : currentProduct || null,
                };
            }).sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));

            setShopOrders(combinedOrders);
            setSales(combinedOrders.reduce((total, order) => (
                order.status === 'Completed' ? total + Number(order.product?.price || 0) : total
            ), 0));

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, [currentShop?.id]);

    // แก้ไขการเรียกใช้ useFocusEffect ให้ถูกต้องตามนี้
    useFocusEffect(
      useCallback(() => {
        fetchDashboardData();
      }, [fetchDashboardData])
    );

    const handleDeleteProduct = (productId) => {
        Alert.alert("ยืนยันการลบ", "คุณแน่ใจหรือไม่ว่าต้องการลบสินค้านี้?", [
            { text: "ยกเลิก", style: "cancel"},
            { text: "ลบ", style: "destructive", onPress: async () => {
                try {
                    await api.delete(`/products/${productId}`);
                    fetchDashboardData();
                } catch(e) { console.error(e)}
            }}
        ])
    };

    const handleUpdateStatus = (order) => {
        if (order.status !== 'Processing' || !order.product) return;

        Alert.alert(
            "อัปเดตสถานะ",
            `อัปเดตสถานะสำหรับสินค้า "${order.product.name}"`,
            [
                { text: "ยกเลิก", style: "cancel" },
                {
                    text: "จัดส่งสำเร็จ",
                    onPress: async () => {
                        try {
                            await api.patch(`/orders/${order.id}`, { status: 'Completed' });
                            Alert.alert("สำเร็จ", "อัปเดตสถานะเรียบร้อย");
                            fetchDashboardData();
                        } catch (error) {
                            Alert.alert("ผิดพลาด", "ไม่สามารถอัปเดตสถานะได้");
                        }
                    },
                },
            ]
        );
    };

    const renderShopOrderItem = (item) => {
        const statusStyle = {
            'Processing': styles.statusProcessing,
            'Completed': styles.statusCompleted,
            'Cancelled': styles.statusCancelled,
        };
        const currentStatus = item.status || 'Processing';
        
        if (!item.product) {
            return (
                <View style={styles.sellerOrderCard}>
                    <Text style={styles.errorText}>ไม่พบข้อมูลสินค้าสำหรับออเดอร์นี้</Text>
                </View>
            );
        }

        return (
            <View style={styles.sellerOrderCard}>
                <View style={styles.sellerOrderInfo}>
                    <Image source={{uri: item.product.image}} style={{width: 50, height: 50, borderRadius: 8}} />
                    <View style={styles.sellerOrderText}>
                        <Text style={styles.sellerOrderProduct} numberOfLines={1}>{item.product.name}</Text>
                        <Text style={[styles.orderStatus, statusStyle[currentStatus]]}>สถานะ: {currentStatus}</Text>
                        <Text style={styles.sellerOrderDate}>วันที่: {new Date(item.orderDate).toLocaleDateString('th-TH')}</Text>
                    </View>
                </View>
                {currentStatus === 'Processing' && (
                    <View style={styles.sellerOrderActions}>
                        <TouchableOpacity style={styles.updateStatusButton} onPress={() => handleUpdateStatus(item)}>
                            <Text style={styles.updateStatusButtonText}>อัปเดตสถานะ</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        );
    };

    const renderProductItem = ({ item }) => (
        <View style={styles.productManagementCard}>
            <Image source={{ uri: item.image }} style={{ width: 50, height: 50, borderRadius: 8 }} />
            <Text style={styles.productManagementName} numberOfLines={1}>{item.name}</Text>
            <View style={{ flexDirection: 'row' }}>
                <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel={`แก้ไข ${item.name}`}
                    onPress={() => navigation.navigate('ProductForm', { shopId: currentShop.id, product: item })}
                >
                    <Ionicons name="pencil" size={24} color="#0275d8" />
                </TouchableOpacity>
                <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel={`ลบ ${item.name}`}
                    onPress={() => handleDeleteProduct(item.id)}
                    style={{ marginLeft: 15 }}
                >
                    <Ionicons name="trash" size={24} color="#d9534f" />
                </TouchableOpacity>
            </View>
        </View>
    );

    if (loading) {
        return <SafeAreaView style={styles.centeredView}><ActivityIndicator size="large" color="#6652D9" /></SafeAreaView>;
    }
    
    return (
        <SafeAreaView style={styles.safeArea}>
            <SectionList
                sections={[
                    { title: 'รายการสั่งซื้อเข้าร้าน', kind: 'orders', data: shopOrders },
                    { title: 'จัดการสินค้า', kind: 'products', data: products },
                ]}
                keyExtractor={(item, index) => `${item.productId ? 'order' : 'product'}-${item.id}-${index}`}
                renderSectionHeader={({ section }) => (
                    <Text style={[styles.subHeaderTitle, { paddingHorizontal: 16 }]}>{section.title}</Text>
                )}
                renderSectionFooter={({ section }) => section.data.length === 0 ? (
                    <Text style={{ textAlign: 'center', marginHorizontal: 16, marginTop: 8, color: '#777' }}>
                        {section.kind === 'orders' ? 'ยังไม่มีคำสั่งซื้อ' : 'ยังไม่มีสินค้าในร้าน'}
                    </Text>
                ) : null}
                renderItem={({ item, section }) => section.kind === 'orders'
                    ? renderShopOrderItem(item)
                    : renderProductItem({ item })}
                contentContainerStyle={{ paddingBottom: 24 }}
                ListHeaderComponent={(
                    <>
                <View style={styles.shopHeader}>
                    <Image source={{ uri: currentShop.shopImage }} style={styles.shopImage} />
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={styles.shopName}>{currentShop.shopName}</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('EditShop', { shop: currentShop })} style={{ marginLeft: 10 }}>
                            <Ionicons name="pencil" size={22} color="#555" />
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={{ paddingHorizontal: 16 }}>
                    <View style={styles.statsContainer}>
                        <View style={styles.statBox}><Text style={styles.statNumber}>{products.length}</Text><Text style={styles.statLabel}>สินค้า</Text></View>
                        <View style={styles.statBox}><Text style={styles.statNumber} numberOfLines={1} adjustsFontSizeToFit>฿{sales.toLocaleString('th-TH')}</Text><Text style={styles.statLabel}>ยอดขายสำเร็จ</Text></View>
                    </View>
                    <WowButton
                        title="เพิ่มสินค้าใหม่"
                        iconName="add-circle"
                        onPress={() => navigation.navigate('ProductForm', { shopId: currentShop.id })}
                        style={{ marginTop: 0 }}
                    />
                </View>
                    </>
                )}
            />
        </SafeAreaView>
    );
};

export default SellerDashboardScreen;
