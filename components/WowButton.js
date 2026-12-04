import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import { palette } from '../styles/globalStyles';

const WowButton = ({ title, onPress, loading = false, iconName, secondary = false, style }) => {
  const foregroundColor = secondary ? palette.primaryDark : '#fff';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading}
      activeOpacity={0.82}
      accessibilityRole="button"
      style={[styles.container, style]}
    >
      <LinearGradient
        colors={secondary ? ['#fff', palette.primaryTint] : [palette.primary, palette.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.button, secondary && styles.secondaryButton]}
      >
        {loading ? (
          <ActivityIndicator color={foregroundColor} />
        ) : (
          <View style={styles.content}>
            {iconName ? <Ionicons name={iconName} size={20} color={foregroundColor} /> : null}
            <Text style={[styles.text, secondary && styles.secondaryText, iconName && styles.textWithIcon]}>
              {title}
            </Text>
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 20,
  },
  button: {
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center', // จัดเนื้อหาแนวนอน (ซ้าย-ขวา) ให้อยู่กลาง
    // **[การแก้ไข]** เพิ่ม justify-content เพื่อจัดเนื้อหาแนวตั้งให้อยู่กลางด้วย
    justifyContent: 'center', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    minHeight: 50, // กำหนดความสูงขั้นต่ำเผื่อกรณี ActivityIndicator
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: palette.primary,
    shadowOpacity: 0.12,
    elevation: 2,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryText: {
    color: palette.primaryDark,
  },
  textWithIcon: {
    marginLeft: 8,
  },
});

export default WowButton;
