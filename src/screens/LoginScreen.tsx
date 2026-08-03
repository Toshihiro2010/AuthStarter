import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {AuthLayout} from '../components/AuthLayout';
import {FormInput} from '../components/FormInput';
import {PrimaryButton} from '../components/PrimaryButton';
import {authService} from '../services/authService';
import type {User} from '../types/auth';
import {validateEmail, validatePassword} from '../utils/validation';

type Props = {
  onLogin: (user: User) => void;
  onGoToRegister: () => void;
};

export function LoginScreen({onLogin, onGoToRegister}: Props) {
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password123');
  const [errors, setErrors] = useState<{email?: string; password?: string}>({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    const nextErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };
    setErrors(nextErrors);
    setServerError('');
    if (nextErrors.email || nextErrors.password) {
      return;
    }

    setLoading(true);
    try {
      onLogin(await authService.login({email, password}));
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'เข้าสู่ระบบไม่สำเร็จ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="ยินดีต้อนรับ" subtitle="เข้าสู่ระบบเพื่อใช้งาน Auth Starter">
      <FormInput
        autoCapitalize="none"
        autoComplete="email"
        error={errors.email}
        keyboardType="email-address"
        label="อีเมล"
        onChangeText={setEmail}
        value={email}
      />
      <FormInput
        autoComplete="current-password"
        error={errors.password}
        label="รหัสผ่าน"
        onChangeText={setPassword}
        secureTextEntry
        value={password}
      />
      {serverError ? <Text style={styles.serverError}>{serverError}</Text> : null}
      <PrimaryButton loading={loading} onPress={submit} title="เข้าสู่ระบบ" />
      <View style={styles.footer}>
        <Text style={styles.footerText}>ยังไม่มีบัญชี? </Text>
        <Pressable accessibilityRole="button" onPress={onGoToRegister}>
          <Text style={styles.link}>สมัครสมาชิก</Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  serverError: {color: '#DC2626', fontSize: 14, textAlign: 'center'},
  footer: {flexDirection: 'row', justifyContent: 'center'},
  footerText: {color: '#6B7280'},
  link: {color: '#4F46E5', fontWeight: '700'},
});
