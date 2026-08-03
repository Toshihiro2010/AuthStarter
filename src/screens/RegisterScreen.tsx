import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import {AuthLayout} from '../components/AuthLayout';
import {FormInput} from '../components/FormInput';
import {PrimaryButton} from '../components/PrimaryButton';
import {authService} from '../services/authService';
import type {User} from '../types/auth';
import {validateEmail, validateName, validatePassword} from '../utils/validation';

type Props = {
  onRegister: (user: User) => void;
  onGoToLogin: () => void;
};

export function RegisterScreen({onRegister, onGoToLogin}: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    const nextErrors = {
      name: validateName(name),
      email: validateEmail(email),
      password: validatePassword(password),
    };
    setErrors(nextErrors);
    setServerError('');
    if (nextErrors.name || nextErrors.email || nextErrors.password) {
      return;
    }

    setLoading(true);
    try {
      onRegister(await authService.register({name, email, password}));
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'สมัครสมาชิกไม่สำเร็จ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="สร้างบัญชี" subtitle="กรอกข้อมูลเพื่อเริ่มต้นใช้งาน">
      <FormInput
        autoComplete="name"
        error={errors.name}
        label="ชื่อ"
        onChangeText={setName}
        value={name}
      />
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
        autoComplete="new-password"
        error={errors.password}
        label="รหัสผ่าน"
        onChangeText={setPassword}
        secureTextEntry
        value={password}
      />
      {serverError ? <Text style={styles.serverError}>{serverError}</Text> : null}
      <PrimaryButton loading={loading} onPress={submit} title="สมัครสมาชิก" />
      <View style={styles.footer}>
        <Text style={styles.footerText}>มีบัญชีแล้ว? </Text>
        <Pressable accessibilityRole="button" onPress={onGoToLogin}>
          <Text style={styles.link}>เข้าสู่ระบบ</Text>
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
