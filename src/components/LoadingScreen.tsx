import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';

interface LoadingScreenProps {
  message?: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  message = 'Loading...',
}) => {
  return (
    <LinearGradient
      colors={[colors.primary['50'], colors.primary['100']]}
      style={styles.container}
    >
      <View style={styles.content}>
        <ActivityIndicator size="large" color={colors.primary['600']} />
        <Text style={styles.message}>{message}</Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    padding: 32,
  },
  message: {
    ...typography.b1,
    color: colors.primary['700'],
    marginTop: 16,
    textAlign: 'center',
  },
});