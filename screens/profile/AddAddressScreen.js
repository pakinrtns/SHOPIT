import React, { useState, useContext, useEffect, useLayoutEffect } from 'react';
import { ScrollView, Alert, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../../context/AuthContext';
import api from '../../api/client';
import InputField from '../../components/InputField';
import WowButton from '../../components/WowButton';
import { styles } from '../../styles/globalStyles';

const AddAddressScreen = ({ navigation, route }) => {
    const { user } = useContext(AuthContext);
    const editingAddress = route.params?.address ?? null;
    const isEditing = Boolean(editingAddress?.id);
    const [fullName, setFullName] = useState(editingAddress?.fullName ?? '');
    const [phone, setPhone] = useState(editingAddress?.phone ?? '');
    const [addressLine1, setAddressLine1] = useState(editingAddress?.addressLine1 ?? '');
    const [addressLine2, setAddressLine2] = useState(editingAddress?.addressLine2 ?? '');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setFullName(editingAddress?.fullName ?? '');
        setPhone(editingAddress?.phone ?? '');
        setAddressLine1(editingAddress?.addressLine1 ?? '');
        setAddressLine2(editingAddress?.addressLine2 ?? '');
    }, [
        editingAddress?.id,
        editingAddress?.fullName,
        editingAddress?.phone,
        editingAddress?.addressLine1,
        editingAddress?.addressLine2,
    ]);

    useLayoutEffect(() => {
        navigation.setOptions({ title: isEditing ? 'แก้ไขที่อยู่' : 'เพิ่มที่อยู่ใหม่' });
    }, [isEditing, navigation]);

    const handleSaveAddress = async () => {
        const addressData = {
            fullName: fullName.trim(),
            phone: phone.trim(),
            addressLine1: addressLine1.trim(),
            addressLine2: addressLine2.trim(),
        };

        if (Object.values(addressData).some(value => !value)) {
            Alert.alert('ข้อมูลไม่ครบ', 'กรุณากรอกข้อมูลที่อยู่ให้ครบถ้วน');
            return;
        }

        setSaving(true);
        try {
            if (isEditing) {
                await api.patch(`/addresses/${editingAddress.id}`, addressData);
            } else {
                await api.post('/addresses', { userId: user.id, ...addressData });
            }

            Alert.alert(
                'สำเร็จ',
                isEditing ? 'แก้ไขที่อยู่เรียบร้อยแล้ว' : 'เพิ่มที่อยู่ใหม่เรียบร้อย',
                [{ text: 'ตกลง', onPress: () => navigation.goBack() }]
            );
        } catch (error) {
            console.error('Failed to save address:', error);
            Alert.alert('บันทึกไม่สำเร็จ', 'กรุณาตรวจสอบการเชื่อมต่อแล้วลองอีกครั้ง');
        } finally {
            setSaving(false);
        }
    };
    
    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.screen}>
                <Text style={styles.screenLead}>
                    {isEditing ? 'แก้ไขข้อมูลที่อยู่สำหรับจัดส่งสินค้า' : 'กรอกข้อมูลให้ครบถ้วน เพื่อให้ร้านค้าจัดส่งสินค้าได้ถูกต้อง'}
                </Text>
                <InputField icon="person" placeholder="ชื่อ-นามสกุล" value={fullName} onChangeText={setFullName} />
                <InputField icon="call" placeholder="หมายเลขโทรศัพท์" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
                <InputField icon="map" placeholder="จังหวัด, เขต/อำเภอ, แขวง/ตำบล, รหัสไปรษณีย์" value={addressLine1} onChangeText={setAddressLine1} />
                <InputField icon="home" placeholder="บ้านเลขที่, ซอย, หมู่, ถนน, อาคาร" value={addressLine2} onChangeText={setAddressLine2} />
                <WowButton
                    title={isEditing ? 'บันทึกการแก้ไข' : 'บันทึกที่อยู่'}
                    onPress={handleSaveAddress}
                    loading={saving}
                    style={{ marginTop: 20 }}
                />
            </ScrollView>
        </SafeAreaView>
    );
};

export default AddAddressScreen;
