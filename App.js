import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { AuthContext } from './context/AuthContext';
import AuthStack from './navigation/AuthStack';
import AppTabs from './navigation/AppTabs';

export default function App() {
  const [user, setUser] = useState(null);

  const authContextValue = {
    signIn: (userData) => setUser(userData),
    signOut: () => setUser(null),
    user,
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      <NavigationContainer>
        <StatusBar barStyle="dark-content" />
        {user ? <AppTabs /> : <AuthStack />}
      </NavigationContainer>
    </AuthContext.Provider>
  );
}