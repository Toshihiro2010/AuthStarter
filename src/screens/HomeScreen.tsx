import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {PrimaryButton} from '../components/PrimaryButton';
import type {User} from '../types/auth';

type Props = {
  user: User;
  onLogout: () => void;
};

export function HomeScreen({user, onLogout}: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
          </View>
          <Text style={styles.greeting}>เข้าสู่ระบบสำเร็จ 🎉</Text>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
        </View>
        <PrimaryButton onPress={onLogout} title="ออกจากระบบ" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {backgroundColor: '#F6F7FB', flex: 1},
  container: {flex: 1, gap: 24, justifyContent: 'center', padding: 24},
  card: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 32,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: '#E0E7FF',
    borderRadius: 36,
    height: 72,
    justifyContent: 'center',
    marginBottom: 20,
    width: 72,
  },
  avatarText: {color: '#4338CA', fontSize: 30, fontWeight: '800'},
  greeting: {color: '#4F46E5', fontSize: 16, fontWeight: '700'},
  name: {color: '#111827', fontSize: 26, fontWeight: '800', marginTop: 10},
  email: {color: '#6B7280', fontSize: 15, marginTop: 4},
});
