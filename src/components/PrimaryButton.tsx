import React from 'react';
import {ActivityIndicator, Pressable, StyleSheet, Text} from 'react-native';

type Props = {
  title: string;
  loading?: boolean;
  onPress: () => void;
};

export function PrimaryButton({title, loading = false, onPress}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={loading}
      onPress={onPress}
      style={({pressed}) => [
        styles.button,
        pressed && styles.pressed,
        loading && styles.disabled,
      ]}>
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text style={styles.title}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    minHeight: 52,
    justifyContent: 'center',
  },
  pressed: {opacity: 0.88},
  disabled: {opacity: 0.65},
  title: {color: '#FFFFFF', fontSize: 16, fontWeight: '700'},
});
