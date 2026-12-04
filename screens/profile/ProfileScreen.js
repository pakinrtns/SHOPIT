import React, { useContext } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../../context/AuthContext';
import { styles } from '../../styles/globalStyles';

const ProfileScreen = ({ navigation }) => {
    const { user, signOut } = useContext(AuthContext);
    if (!user) {
        return null;
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.screen}>
                <View style={styles.profilePageHeader}>
                    <Text style={styles.profilePageTitle}>บัญชีของฉัน</Text>
                    <Text style={styles.profilePageSubtitle}>จัดการข้อมูลส่วนตัว ที่อยู่ และร้านค้าของคุณ</Text>
                </View>

                <View style={styles.profileHero}>
                    <View style={styles.profileAvatarWrap}>
                        <Image source={{ uri: user.profileImage || `https://i.pravatar.cc/150?u=${user.email}` }} style={styles.profileImage} />
                        <TouchableOpacity
                            accessibilityRole="button"
                            accessibilityLabel="แก้ไขโปรไฟล์"
                            onPress={() => navigation.navigate('EditProfile')}
                            style={styles.profileEditBadge}
                        >
                            <Ionicons name="pencil" size={14} color="#fff" />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.profileIdentity}>
                        <Text style={styles.profileName} numberOfLines={1}>{user.username}</Text>
                        <Text style={styles.profileEmail} numberOfLines={1}>{user.email}</Text>
                    </View>
                </View>

                <Text style={styles.profileSectionLabel}>การตั้งค่าบัญชี</Text>
                <View style={styles.profileMenuGroup}>
                    <TouchableOpacity style={styles.profileMenuItem} onPress={() => navigation.navigate('MyAddresses')}>
                        <View style={styles.profileMenuIcon}><Ionicons name="location-outline" size={21} color="#6652D9" /></View>
                        <Text style={styles.profileMenuText}>ที่อยู่ของฉัน</Text>
                        <Ionicons name="chevron-forward" size={20} color="#AAA5B8" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.profileMenuItem} onPress={() => navigation.navigate('MyShop')}>
                        <View style={styles.profileMenuIcon}><Ionicons name="storefront-outline" size={21} color="#6652D9" /></View>
                        <Text style={styles.profileMenuText}>ร้านค้าของฉัน</Text>
                        <Ionicons name="chevron-forward" size={20} color="#AAA5B8" />
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.profileMenuItem, styles.profileMenuLast]} onPress={signOut}>
                        <View style={[styles.profileMenuIcon, styles.profileMenuDangerIcon]}><Ionicons name="log-out-outline" size={21} color="#C44550" /></View>
                        <Text style={[styles.profileMenuText, styles.profileMenuDanger]}>ออกจากระบบ</Text>
                        <Ionicons name="chevron-forward" size={20} color="#AAA5B8" />
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default ProfileScreen;
