import React, { useState, useContext, useLayoutEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../../context/AuthContext';
import api from '../../api/client';
import { palette, styles } from '../../styles/globalStyles';
import WowButton from '../../components/WowButton';

const MyAddressesScreen = ({ navigation }) => {
    const { user } = useContext(AuthContext);
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);

    const fetchAddresses = async () => {
        if (!user?.id) {
            setAddresses([]);
            setLoading(false);
            return;
        }

        setLoading(true);
        try {
            const userAddresses = await api.get(`/addresses?userId=${user.id}`);
            setAddresses(Array.isArray(userAddresses) ? userAddresses : []);
        } catch (e) {
            console.error('Failed to fetch addresses:', e);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteAddress = (address) => {
        Alert.alert(
            'ลบที่อยู่นี้หรือไม่?',
            `ต้องการลบที่อยู่ของ ${address.fullName} ใช่ไหม`,
            [
                { text: 'ยกเลิก', style: 'cancel' },
                {
                    text: 'ลบที่อยู่',
                    style: 'destructive',
                    onPress: async () => {
                        setDeletingId(address.id);
                        try {
                            await api.delete(`/addresses/${address.id}`);
                            setAddresses(current => current.filter(item => item.id !== address.id));
                        } catch (error) {
                            console.error('Failed to delete address:', error);
                            Alert.alert('ลบไม่สำเร็จ', 'กรุณาตรวจสอบการเชื่อมต่อแล้วลองอีกครั้ง');
                        } finally {
                            setDeletingId(null);
                        }
                    },
                },
            ]
        );
    };

    useFocusEffect(
        useCallback(() => {
            fetchAddresses();
        }, [user.id])
    );

    useLayoutEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <TouchableOpacity onPress={() => navigation.navigate('AddAddress')} style={{ padding: 5 }}>
                    <Ionicons name="add-circle-outline" size={27} color="#6652D9" style={{ marginRight: 14 }} />
                </TouchableOpacity>
            ),
         });
    }, [navigation]);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.screen}>
                <Text style={styles.screenLead}>เพิ่มหรือเลือกที่อยู่สำหรับการจัดส่งสินค้า</Text>
                 {loading ? <ActivityIndicator size="large" color="#6652D9"/> :
                    addresses.length === 0 ? (
                     <View style={styles.centeredView}>
                         <View style={styles.emptyIconWrap}>
                             <Ionicons name="location-outline" size={34} color="#6652D9" />
                         </View>
                         <Text style={styles.emptyStateTitle}>ยังไม่มีที่อยู่จัดส่ง</Text>
                         <Text style={styles.emptyText}>เพิ่มที่อยู่ไว้ เพื่อให้สั่งซื้อสินค้าได้สะดวกขึ้น</Text>
                         <View style={{ width: '80%', marginTop: 10 }}>
                             <WowButton title="เพิ่มที่อยู่" iconName="add-outline" onPress={() => navigation.navigate('AddAddress')} style={{ marginTop: 0 }} />
                         </View>
                     </View>
                 ) : (
                     <FlatList
                         data={addresses}
                         keyExtractor={item => item.id.toString()}
                         renderItem={({ item }) => (
                             <View style={styles.addressCard}>
                                 <View style={styles.addressCardHeader}>
                                     <View style={styles.addressIconWrap}><Ionicons name="home-outline" size={20} color="#6652D9" /></View>
                                     <View style={{ flex: 1 }}>
                                         <Text style={styles.addressTextBold}>{item.fullName}</Text>
                                         <Text style={styles.addressPhone}>{item.phone}</Text>
                                     </View>
                                 </View>
                                 <Text style={styles.addressBody}>{item.addressLine2}</Text>
                                 <Text style={styles.addressBody}>{item.addressLine1}</Text>
                                 <View style={styles.addressActions}>
                                     <TouchableOpacity
                                         accessibilityRole="button"
                                         accessibilityLabel={`แก้ไขที่อยู่ของ ${item.fullName}`}
                                         disabled={deletingId !== null}
                                         onPress={() => navigation.navigate('AddAddress', { address: item })}
                                         style={[styles.addressActionButton, styles.addressEditButton]}
                                     >
                                         <Ionicons name="create-outline" size={17} color={palette.primaryDark} />
                                         <Text style={[styles.addressActionText, { color: palette.primaryDark }]}>แก้ไข</Text>
                                     </TouchableOpacity>
                                     <TouchableOpacity
                                         accessibilityRole="button"
                                         accessibilityLabel={`ลบที่อยู่ของ ${item.fullName}`}
                                         disabled={deletingId !== null}
                                         onPress={() => handleDeleteAddress(item)}
                                         style={[styles.addressActionButton, styles.addressDeleteButton]}
                                     >
                                         {deletingId === item.id ? (
                                             <ActivityIndicator size="small" color={palette.danger} />
                                         ) : (
                                             <>
                                                 <Ionicons name="trash-outline" size={17} color={palette.danger} />
                                                 <Text style={[styles.addressActionText, { color: palette.danger }]}>ลบ</Text>
                                             </>
                                         )}
                                     </TouchableOpacity>
                                 </View>
                             </View>
                         )}
                         contentContainerStyle={{ paddingBottom: 20 }}
                     />
                 )}
            </View>
        </SafeAreaView>
    );
};

export default MyAddressesScreen;
