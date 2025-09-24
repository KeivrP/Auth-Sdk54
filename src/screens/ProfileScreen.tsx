import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { BiometricService } from '../services/biometric';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';

export const ProfileScreen: React.FC = () => {
  const { user, logout, enableBiometric, disableBiometric, biometricEnabled } = useAuth();

  const handleLogout = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            if (Platform.OS !== 'web') {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            }
            await logout();
          },
        },
      ]
    );
  };

  const handleBiometricToggle = async () => {
    try {
      if (biometricEnabled) {
        await disableBiometric();
        Alert.alert('Success', 'Biometric authentication has been disabled.');
      } else {
        const isAvailable = await BiometricService.isAvailable();
        if (!isAvailable) {
          Alert.alert(
            'Not Available',
            'Biometric authentication is not available on this device.'
          );
          return;
        }

        await enableBiometric();
        Alert.alert('Success', 'Biometric authentication has been enabled.');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to update biometric settings.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Profile</Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Account</Text>
            <View style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.label}>Name</Text>
                <Text style={styles.value}>{user?.name}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.row}>
                <Text style={styles.label}>Email</Text>
                <Text style={styles.value}>{user?.email}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.row}>
                <Text style={styles.label}>Provider</Text>
                <Text style={styles.value}>{user?.provider}</Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Security</Text>
            <View style={styles.card}>
              <View style={styles.row}>
                <View style={styles.rowContent}>
                  <Text style={styles.label}>Biometric Authentication</Text>
                  <Text style={styles.description}>
                    Use {BiometricService.getBiometricName()} for quick access
                  </Text>
                </View>
                <Button
                  title={biometricEnabled ? 'Disable' : 'Enable'}
                  onPress={handleBiometricToggle}
                  variant={biometricEnabled ? 'outline' : 'primary'}
                  size="small"
                />
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Button
              title="Sign Out"
              onPress={handleLogout}
              variant="outline"
              size="large"
              style={styles.signOutButton}
              textStyle={styles.signOutText}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.grey['50'],
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  title: {
    ...typography.h3,
    color: colors.grey['900'],
    marginBottom: 32,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    ...typography.s1,
    color: colors.grey['900'],
    marginBottom: 12,
  },
  card: {
    backgroundColor: colors.white['100'],
    borderRadius: 16,
    padding: 20,
    shadowColor: colors.black['100'],
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  rowContent: {
    flex: 1,
  },
  label: {
    ...typography.b2,
    color: colors.grey['900'],
    marginBottom: 2,
  },
  value: {
    ...typography.b3,
    color: colors.grey['600'],
  },
  description: {
    ...typography.c1,
    color: colors.grey['500'],
  },
  divider: {
    height: 1,
    backgroundColor: colors.grey['200'],
    marginVertical: 4,
  },
  signOutButton: {
    borderColor: colors.danger['600'],
  },
  signOutText: {
    color: colors.danger['600'],
  },
});