import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';

export const SettingsScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.title}>Settings</Text>
          
          <View style={styles.card}>
            <Text style={styles.cardTitle}>App Settings</Text>
            <Text style={styles.cardText}>
              Configure your app preferences and security settings here.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Notifications</Text>
            <Text style={styles.cardText}>
              Manage your notification preferences.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Privacy</Text>
            <Text style={styles.cardText}>
              Control your privacy and data sharing settings.
            </Text>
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
  card: {
    backgroundColor: colors.white['100'],
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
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
    marginBottom: 8,
  },
  cardText: {
    ...typography.b3,
    color: colors.grey['600'],
    lineHeight: 20,
  },
});