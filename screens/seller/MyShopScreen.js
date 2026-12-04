import React, { useEffect, useContext } from 'react';
import { ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../../context/AuthContext';
import api from '../../api/client';
import { styles } from '../../styles/globalStyles';

const MyShopScreen = ({ navigation }) => {
    const { user } = useContext(AuthContext);
    
    // Using useFocusEffect to re-check every time the screen is focused
    useFocusEffect(
      React.useCallback(() => {
        let isActive = true;

        const checkShop = async () => {
            try {
                const shops = await api.get(`/shops?userId=${user.id}`);
                if (isActive) {
                    if (shops.length > 0) {
                        navigation.replace('SellerDashboard', { shop: shops[0] });
                    } else {
                        navigation.replace('CreateShop');
                    }
                }
            } catch (error) {
                console.error("Failed to check shop status:", error);
                if (isActive) {
                    // Optionally navigate to an error screen or back
                    navigation.goBack();
                }
            }
        };

        checkShop();

        return () => {
          isActive = false;
        };
      }, [user.id, navigation])
    );

    return (
        <SafeAreaView style={styles.container}>
            <ActivityIndicator size="large" color="#6652D9" />
        </SafeAreaView>
    );
};

export default MyShopScreen;
