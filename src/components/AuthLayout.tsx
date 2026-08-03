import React, {type PropsWithChildren} from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

type Props = PropsWithChildren<{
  title: string;
  subtitle: string;
}>;

export function AuthLayout({title, subtitle, children}: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled">
          <View style={styles.brandBadge}>
            <Text style={styles.brandText}>A</Text>
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
          <View style={styles.form}>{children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1},
  safeArea: {backgroundColor: '#F6F7FB', flex: 1},
  content: {flexGrow: 1, justifyContent: 'center', padding: 24},
  brandBadge: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#4F46E5',
    borderRadius: 18,
    height: 64,
    justifyContent: 'center',
    marginBottom: 28,
    width: 64,
  },
  brandText: {color: '#FFFFFF', fontSize: 30, fontWeight: '800'},
  title: {
    color: '#111827',
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: '#6B7280',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
    textAlign: 'center',
  },
  form: {gap: 16, marginTop: 32},
});
