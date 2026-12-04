import React, { useState, useContext, useCallback } from 'react';
import { View, Text, FlatList, Image, ActivityIndicator, RefreshControl, TouchableOpacity, Alert } from 'react-native'; // เพิ่ม TouchableOpacity, Alert
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';

import { AuthContext } from '../../context/AuthContext';
import api from '../../api/client';
import { styles } from '../../styles/globalStyles';

const OrdersScreen = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const { user } = useContext(AuthContext);

    const fetchOrders = useCallback(async () => {
        if (!user) {
            setLoading(false);
            return;
        }
        try {
            const userOrders = await api.get(`/orders?userId=${user.id}&_sort=orderDate&_order=desc`);
            const allProducts = await api.get('/products');
            const productsMap = new Map(allProducts.map(p => [p.id, p]));
            const combinedOrders = userOrders.map(order => {
                const currentProduct = productsMap.get(order.productId);
                return {
                    ...order,
                    product: order.productSnapshot
                        ? { ...(currentProduct || {}), ...order.productSnapshot }
                        : currentProduct || null,
                };
            });
            setOrders(combinedOrders);
        } catch (error) {
            console.error("Failed to fetch orders:", error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [user]);

    useFocusEffect(
        useCallback(() => {
            setLoading(true);
            fetchOrders();
        }, [fetchOrders])
    );

    const onRefresh = () => {
        setRefreshing(true);
        fetchOrders();
    };

    // **[จุดที่เพิ่ม]** ฟังก์ชันสำหรับยกเลิกออเดอร์
    const handleCancelOrder = (orderId) => {
        Alert.alert(
            "ยืนยันการยกเลิก",
            "คุณต้องการยกเลิกคำสั่งซื้อนี้ใช่หรือไม่?",
            [
                { text: "ไม่", style: "cancel" },
                {
                    text: "ใช่, ยกเลิก",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            // ใช้การ PATCH เพื่อเปลี่ยนสถานะเป็น Cancelled
                            await api.patch(`/orders/${orderId}`, { status: 'Cancelled' });
                            Alert.alert("สำเร็จ", "คำสั่งซื้อของคุณถูกยกเลิกแล้ว");
                            fetchOrders(); // โหลดข้อมูลใหม่
                        } catch (error) {
                            Alert.alert("ผิดพลาด", "ไม่สามารถยกเลิกคำสั่งซื้อได้");
                        }
                    },
                },
            ]
        );
    };

    const renderOrderItem = ({ item }) => {
        if (!item || !item.product) {
            return (
                <View style={styles.orderCard}>
                    <View style={styles.orderInfo}><Text style={styles.errorText}>ข้อมูลรายการสั่งซื้อไม่ถูกต้อง</Text></View>
                </View>
            );
        }

        // **[จุดที่แก้ไข]** เพิ่ม object สำหรับเลือก style ตามสถานะ
        const statusStyle = {
            'Processing': styles.statusProcessing,
            'Completed': styles.statusCompleted,
            'Cancelled': styles.statusCancelled,
        };
        const currentStatus = item.status || 'Processing';

        return (
            <View style={styles.orderCard}>
                <Image source={{ uri: item.product.image }} style={styles.orderImage} />
                <View style={styles.orderInfo}>
                    <Text style={styles.orderProductName} numberOfLines={1}>{item.product.name}</Text>
                    <Text style={styles.orderPrice}>฿{Number(item.product.price || 0).toLocaleString('th-TH')}</Text>
                    <Text style={[styles.orderStatus, statusStyle[currentStatus]]}>
                        สถานะ: {currentStatus}
                    </Text>
                    {/* **[จุดที่เพิ่ม]** แสดงปุ่มยกเลิกถ้าสถานะเป็น Processing */}
                    {currentStatus === 'Processing' && (
                        <TouchableOpacity style={styles.cancelButton} onPress={() => handleCancelOrder(item.id)}>
                            <Text style={styles.cancelButtonText}>ยกเลิกคำสั่งซื้อ</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        );
    };

    if (loading && !refreshing) {
        return <View style={styles.centeredView}><ActivityIndicator size="large" color="#6652D9" /></View>;
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <Text style={styles.headerTitle}>คำสั่งซื้อของฉัน</Text>
            <FlatList
                data={orders}
                renderItem={renderOrderItem}
                keyExtractor={(item) => item.id.toString()}
                ListEmptyComponent={<View style={styles.emptyContainer}><Ionicons name="receipt-outline" size={60} color="#ccc" /><Text style={styles.emptyText}>ยังไม่มีรายการสั่งซื้อ</Text></View>}
                contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 16 }}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#6652D9']} />}
            />
        </SafeAreaView>
    );
};

export default OrdersScreen;
