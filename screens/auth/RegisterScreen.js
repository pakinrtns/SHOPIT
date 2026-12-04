import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import InputField from '../../components/InputField';
import WowButton from '../../components/WowButton';
import api from '../../api/client';
import { styles } from '../../styles/globalStyles';
import { SafeAreaView } from 'react-native-safe-area-context';

const RegisterScreen = ({ navigation }) => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        const trimmedEmail = email.trim();
        const trimmedUsername = username.trim();

        if (!trimmedUsername || !trimmedEmail || !password) {
            Alert.alert('ข้อมูลไม่ครบถ้วน', 'กรุณากรอกข้อมูลให้ครบทุกช่อง');
            return;
        }

        setLoading(true);
        try {
            const existingUsers = await api.get(`/users?email=${trimmedEmail}`);
            if (existingUsers && existingUsers.length > 0) {
                Alert.alert('ผิดพลาด', 'อีเมลนี้ถูกใช้งานแล้ว กรุณาใช้อีเมลอื่น');
                setLoading(false); // [จุดที่แก้ไข] เพิ่ม setLoading(false)
                return;
            }

            const newUser = { 
                username: trimmedUsername, 
                email: trimmedEmail, 
                password,
                // [จุดที่แก้ไข] - ลบบรรทัด profileImage ออกไปก่อน
            };

            await api.post('/users', newUser);
            Alert.alert('สำเร็จ', 'สมัครใช้งานสำเร็จ! กรุณาเข้าสู่ระบบ');
            navigation.goBack();

        } catch (error) {
            console.error("Registration failed:", error);
            Alert.alert('ผิดพลาด', 'การสมัครสมาชิกล้มเหลว'); // [จุดที่แก้ไข] เพิ่ม Alert
        } finally {
            setLoading(false);
        }
    };

    return (
        <LinearGradient colors={['#FBFAFF', '#EEEAFE']} style={styles.container}>
            <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', width: '100%' }}>
                <View style={styles.authContainer}>
                    <Text style={styles.brandMark}>SHOPIT</Text>
                    <Text style={styles.title}>สร้างบัญชีใหม่</Text>
                    <Text style={styles.authSubtitle}>สมัครสมาชิกเพื่อเริ่มต้นช้อปปิ้ง</Text>
                    <InputField 
                        icon="person-outline" 
                        placeholder="ชื่อผู้ใช้" 
                        value={username} 
                        onChangeText={setUsername} 
                    />
                    <InputField 
                        icon="mail-outline" 
                        placeholder="อีเมล" 
                        value={email} 
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                    <InputField 
                        icon="lock-closed-outline" 
                        placeholder="รหัสผ่าน" 
                        value={password} 
                        onChangeText={setPassword} 
                        secureTextEntry 
                    />
                    
                    <WowButton title="สมัครใช้งาน" onPress={handleRegister} loading={loading} />

                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Text style={styles.linkText}>มีบัญชีอยู่แล้ว? เข้าสู่ระบบ</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </LinearGradient>
    );
};

export default RegisterScreen;
