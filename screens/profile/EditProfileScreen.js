import React, { useState, useContext } from 'react';
import { ScrollView, Alert, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../../context/AuthContext';
import api from '../../api/client';
import InputField from '../../components/InputField';
import WowButton from '../../components/WowButton';
import { styles } from '../../styles/globalStyles';

const EditProfileScreen = ({ navigation }) => {
    const { user, signIn } = useContext(AuthContext);
    const [username, setUsername] = useState(user?.username || '');
    const [profileImage, setProfileImage] = useState(user?.profileImage || '');
    const [loading, setLoading] = useState(false);

    const handleSaveProfile = async () => {
        if (!username) {
            Alert.alert('ผิดพลาด', 'กรุณาใส่ชื่อผู้ใช้');
            return;
        }

        setLoading(true);
        try {
            // ส่งข้อมูลไปอัปเดตที่เซิร์ฟเวอร์
            const updatedUserData = {
                username,
                profileImage: profileImage || `https://i.pravatar.cc/150?u=${user.email}` // ใส่รูป default ถ้าว่าง
            };
            await api.patch(`/users/${user.id}`, updatedUserData);

            // อัปเดตข้อมูลใน AuthContext เพื่อให้แอปแสดงผลใหม่ทันที
            signIn({ ...user, ...updatedUserData });

            Alert.alert('สำเร็จ', 'บันทึกข้อมูลส่วนตัวเรียบร้อย');
            navigation.goBack();
        } catch (error) {
            console.error("Failed to update profile", error);
            Alert.alert('ผิดพลาด', 'ไม่สามารถบันทึกข้อมูลได้');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.screen}>
                <Text style={styles.screenLead}>แก้ไขชื่อและรูปโปรไฟล์ที่แสดงในบัญชีของคุณ</Text>
                <InputField
                    icon="person-outline"
                    placeholder="ชื่อผู้ใช้"
                    value={username}
                    onChangeText={setUsername}
                />
                <InputField
                    icon="image-outline"
                    placeholder="URL รูปโปรไฟล์"
                    value={profileImage}
                    onChangeText={setProfileImage}
                />
                <WowButton
                    title="บันทึกข้อมูล"
                    onPress={handleSaveProfile}
                    loading={loading}
                    style={{ marginTop: 20 }}
                />
            </ScrollView>
        </SafeAreaView>
    );
};

export default EditProfileScreen;
