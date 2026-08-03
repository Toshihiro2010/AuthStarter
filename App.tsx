import React, {useState} from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import {HomeScreen} from './src/screens/HomeScreen';
import {LoginScreen} from './src/screens/LoginScreen';
import {RegisterScreen} from './src/screens/RegisterScreen';
import {authService} from './src/services/authService';
import type {AuthScreen, User} from './src/types/auth';

function App(): React.JSX.Element {
  const [screen, setScreen] = useState<AuthScreen>('login');
  const [user, setUser] = useState<User | null>(null);

  const handleLogout = async () => {
    await authService.logout();
    setUser(null);
    setScreen('login');
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#F6F7FB" />
      {user ? (
        <HomeScreen user={user} onLogout={handleLogout} />
      ) : screen === 'register' ? (
        <RegisterScreen
          onRegister={registeredUser => setUser(registeredUser)}
          onGoToLogin={() => setScreen('login')}
        />
      ) : (
        <LoginScreen
          onLogin={loggedInUser => setUser(loggedInUser)}
          onGoToRegister={() => setScreen('register')}
        />
      )}
    </SafeAreaProvider>
  );
}

export default App;
