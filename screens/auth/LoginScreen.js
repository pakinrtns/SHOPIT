import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import { AuthContext } from '../../context/AuthContext';
import InputField from '../../components/InputField';
import WowButton from '../../components/WowButton';
import api from '../../api/client';
import { styles } from '../../styles/globalStyles';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const { signIn } = useContext(AuthContext);

  const handleLogin = async () => {
    const trimmedEmail = email.trim();
    setErrorMessage('');
    if (!trimmedEmail || !password) {
      setErrorMessage('กรุณากรอกอีเมลและรหัสผ่าน');
      return;
    }
    
    setLoading(true);
    try {
        const users = await api.get(`/users?email=${encodeURIComponent(trimmedEmail)}`);
        if (users && users.length > 0 && users[0].password === password) {
            signIn(users[0]);
        } else {
            setErrorMessage('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
        }
    } catch (error) {
        console.error("Login failed:", error);
        setErrorMessage('เข้าสู่ระบบไม่ได้ กรุณาตรวจสอบการเชื่อมต่อเซิร์ฟเวอร์แล้วลองอีกครั้ง');
    } finally {
        setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#FBFAFF', '#EEEAFE']} style={styles.container}>
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center', width: '100%' }}>
        <View style={styles.authContainer}>
          
          {/* **[จุดที่แก้ไข]** เปลี่ยนมาใช้ require() สำหรับรูปภาพในโปรเจกต์ */}
          <Image source={require('../../assets/image.png')} style={styles.logo} />

          <Text style={styles.title}>ยินดีต้อนรับ</Text>
          <Text style={styles.authSubtitle}>เข้าสู่ระบบเพื่อเริ่มช้อปในแบบของคุณ</Text>
          
          <InputField 
              icon="mail-outline" 
              placeholder="อีเมล" 
              value={email} 
              onChangeText={(value) => {
                setEmail(value);
                setErrorMessage('');
              }}
              keyboardType="email-address"
          />
          <InputField 
              icon="lock-closed-outline" 
              placeholder="รหัสผ่าน" 
              value={password} 
              onChangeText={(value) => {
                setPassword(value);
                setErrorMessage('');
              }}
              secureTextEntry 
          />

          {errorMessage ? (
            <View style={styles.authErrorBanner} accessibilityRole="alert">
              <Ionicons name="alert-circle" size={20} color="#b42318" />
              <Text style={styles.authErrorText}>{errorMessage}</Text>
            </View>
          ) : null}
          
          <WowButton title="เข้าสู่ระบบ" onPress={handleLogin} loading={loading} />

          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.linkText}>ยังไม่มีบัญชี? สมัครใช้งาน</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default LoginScreen;
