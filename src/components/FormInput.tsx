import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';

type Props = TextInputProps & {
  label: string;
  error?: string;
};

export function FormInput({label, error, style, ...props}: Props) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor="#9CA3AF"
        style={[styles.input, error ? styles.inputError : undefined, style]}
        {...props}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {gap: 7},
  label: {color: '#1F2937', fontSize: 14, fontWeight: '600'},
  input: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D7DCE5',
    borderRadius: 12,
    borderWidth: 1,
    color: '#111827',
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  inputError: {borderColor: '#DC2626'},
  error: {color: '#DC2626', fontSize: 12},
});
