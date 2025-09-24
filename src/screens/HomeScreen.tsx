import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';

export const HomeScreen: React.FC = () => {
  const { user } = useAuth();

  return (
    <LinearGradient
      colors={[colors.white['100'], colors.primary['50']]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <View style={styles.userInfo}>
              {user?.avatar && (
                <Image source={{ uri: user.avatar }} style={styles.avatar} />
              )}
              <View style={styles.userText}>
                <Text style={styles.welcomeText}>Welcome back,</Text>
                <Text style={styles.userName}>{user?.name}</Text>
              </View>
            </View>
          </View>

          <View style={styles.content}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Account Information</Text>
              <View style={styles.infoRow}>
                <Text style={styles.label}>Email:</Text>
                <Text style={styles.value}>{user?.email}</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.label}>Provider:</Text>
                <Text style={styles.value}>{user?.provider}</Text>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Security Status</Text>
              <View style={styles.statusItem}>
                <View style={styles.statusIndicator} />
                <Text style={styles.statusText}>Biometric Authentication Active</Text>
              </View>
              <View style={styles.statusItem}>
                <View style={styles.statusIndicator} />
                <Text style={styles.statusText}>Auto Token Refresh Enabled</Text>
              </View>
              <View style={styles.statusItem}>
                <View style={styles.statusIndicator} />
                <Text style={styles.statusText}>Secure Storage Protected</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingBottom: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  userText: {
    flex: 1,
  },
  welcomeText: {
    ...typography.b2,
    color: colors.grey['600'],
  },
  userName: {
    ...typography.h4,
    color: colors.grey['900'],
    marginTop: 4,
  },
  content: {
    padding: 24,
    paddingTop: 0,
    gap: 16,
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
  cardTitle: {
    ...typography.s1,
    color: colors.grey['900'],
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  label: {
    ...typography.b3,
    color: colors.grey['600'],
  },
  value: {
    ...typography.b3,
    color: colors.grey['900'],
    fontWeight: '600',
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success['500'],
    marginRight: 12,
  },
  statusText: {
    ...typography.b3,
    color: colors.grey['700'],
  },
});