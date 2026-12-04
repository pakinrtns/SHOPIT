import React, { useState, useCallback, useContext } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { AuthContext } from '../../context/AuthContext';
import api from '../../api/client';
import WowButton from '../../components/WowButton';
import { styles } from '../../styles/globalStyles';

const CheckoutScreen = ({ route, navigation }) => {
    const { product } = route.params;
    const { user } = useContext(AuthContext);
    const [addresses, setAddresses] = useState([]);
    const [selectedAddressId, setSelectedAddressId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [placingOrder, setPlacingOrder] = useState(false);

    useFocusEffect(useCallback(() => {
        let isActive = true;

        const fetchAddresses = async () => {
            if (!user) {
                setAddresses([]);
                setSelectedAddressId(null);
                setLoading(false);
                return;
            }
            setLoading(true);
            try {
                const userAddresses = await api.get(`/addresses?userId=${user.id}`);
                if (isActive) {
                    setAddresses(userAddresses);
                    setSelectedAddressId(currentId => (
                        userAddresses.some(address => address.id === currentId)
                            ? currentId
                            : userAddresses[0]?.id ?? null
                    ));
                }
            } catch (error) {
                console.error("Failed to fetch addresses:", error);
            } finally {
                if (isActive) setLoading(false);
            }
        };
        fetchAddresses();

        return () => { isActive = false; };
    }, [user?.id]));

    const handleConfirmOrder = async () => {
        if (!selectedAddressId) {
            Alert.alert('ผิดพลาด', 'กรุณาเลือกหรือเพิ่มที่อยู่สำหรับจัดส่ง');
            return;
        }
        
        setPlacingOrder(true);
        try {
            const orderData = {
                userId: user.id,
                productId: product.id,
                addressId: selectedAddressId,
                productSnapshot: {
                    id: product.id,
                    shopId: product.shopId,
                    name: product.name,
                    price: Number(product.price),
                    image: product.image,
                    shopName: product.shopName,
                },
                status: 'Processing',
                orderDate: new Date().toISOString()
            };

            await api.post('/orders', orderData);
            navigation.navigate('OrderSuccess');
            
        } catch (e) {
            Alert.alert('ผิดพลาด', 'ไม่สามารถบันทึกการสั่งซื้อได้');
            console.error(e);
        } finally {
            setPlacingOrder(false);
        }
    };

    if (loading) {
        return <View style={styles.centeredView}><ActivityIndicator size="large" color="#6652D9" /></View>;
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.screen}>
                <Text style={[styles.headerTitle, styles.screenHeaderTitle]}>ชำระเงิน</Text>
                
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>สินค้าของคุณ</Text>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Image source={{uri: product.image}} style={styles.orderImage} />
                        <View style={styles.orderInfo}>
                            <Text style={styles.productName}>{product.name}</Text>
                            <Text style={styles.productPrice}>{product.price.toLocaleString()} บาท</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>เลือกที่อยู่จัดส่ง</Text>
                    {addresses.length === 0 ? (
                        <TouchableOpacity
                            style={styles.addAddressPrompt}
                            onPress={() => navigation.navigate('ProfileStack', { screen: 'MyAddresses' })}
                            accessibilityRole="button"
                        >
                            <Ionicons name="add-circle-outline" size={24} color="#6652D9" />
                            <View style={{ flex: 1, marginLeft: 12 }}>
                                <Text style={styles.addAddressTitle}>เพิ่มที่อยู่จัดส่ง</Text>
                                <Text style={styles.addAddressSubtitle}>แตะเพื่อบันทึกที่อยู่ใหม่</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color="#777" />
                        </TouchableOpacity>
                    ) : (
                        addresses.map(addr => (
                            <TouchableOpacity 
                                key={addr.id} 
                                style={[styles.addressOption, selectedAddressId === addr.id && styles.addressSelected]}
                                onPress={() => setSelectedAddressId(addr.id)}>
                                <Ionicons name={selectedAddressId === addr.id ? 'radio-button-on' : 'radio-button-off'} size={24} color="#6652D9" style={{marginRight: 15}}/>
                                <View style={{flex: 1}}>
                                    <Text style={styles.addressTextBold}>{addr.fullName}</Text>
                                    <Text>{addr.phone}</Text>
                                    <Text>{addr.addressLine1}, {addr.addressLine2}</Text>
                                </View>
                            </TouchableOpacity>
                        ))
                    )}
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>วิธีการชำระเงิน</Text>
                    <Text>✅ เก็บเงินปลายทาง</Text>
                </View>
            </ScrollView>
            <View style={styles.bottomBar}>
                <WowButton title="ยืนยันการสั่งซื้อ" onPress={handleConfirmOrder} loading={placingOrder} style={{ marginTop: 0 }} />
            </View>
        </SafeAreaView>
    );
};

export default CheckoutScreen;
