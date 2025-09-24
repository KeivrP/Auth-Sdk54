import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Alert,
  Platform,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { BiometricService } from '../services/biometric';
import { colors } from '../styles/colors';
import { typography } from '../styles/typography';

export const LoginScreen: React.FC = () => {
  const { login, loginWithBiometric, loginWithEmail, user, tokens } = useAuth();
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loadingEmail, setLoadingEmail] = useState(false);

  const handleLogin = async (provider: 'google' | 'facebook') => {
    try {
      if (Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      
      setLoadingProvider(provider);
      await login(provider);
    } catch (error) {
      Alert.alert('Error', `Error al iniciar sesión con ${provider}`);
    } finally {
      setLoadingProvider(null);
    }
  };

  const handleEmailLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Por favor ingresa tu email y contraseña');
      return;
    }

    try {
      if (Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }

      setLoadingEmail(true);
      await loginWithEmail(email.trim(), password);
    } catch (error) {
      Alert.alert('Error', 'Email o contraseña incorrectos');
    } finally {
      setLoadingEmail(false);
    }
  };

  const handleBiometricLogin = async () => {
    try {
      const isAvailable = await BiometricService.isAvailable();
      if (!isAvailable) {
        Alert.alert(
          'Biométricos No Disponibles',
          'La autenticación biométrica no está disponible en este dispositivo.'
        );
        return;
      }

      if (Platform.OS !== 'web') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }

      await loginWithBiometric();
    } catch (error) {
      Alert.alert('Autenticación Fallida', 'Intenta nuevamente o usa otro método de inicio de sesión.');
    }
  };

  const showBiometricOption = user && tokens;

  if (showEmailForm) {
    return (
      <LinearGradient
        colors={[colors.primary['50'], colors.white['100']]}
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.content}>
            <View style={styles.header}>
              <Text style={styles.title}>Iniciar Sesión</Text>
              <Text style={styles.subtitle}>
                Ingresa tus credenciales para continuar
              </Text>
            </View>

            <View style={styles.formContainer}>
              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Nombre</Text>
                <TextInput
                  style={styles.textInput}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="tu@email.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Contraseña</Text>
                <TextInput
                  style={styles.textInput}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Tu contraseña"
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              <Button
                title="Iniciar Sesión"
                onPress={handleEmailLogin}
                variant="primary"
                size="large"
                loading={loadingEmail}
                style={styles.loginButton}
              />

              <TouchableOpacity
                onPress={() => setShowEmailForm(false)}
                style={styles.backButton}
              >
                <Text style={styles.backButtonText}>
                  ← Volver a otras opciones
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={[colors.primary['50'], colors.white['100']]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Bienvenido de Vuelta</Text>
            <Text style={styles.subtitle}>
              Inicia sesión para continuar a tu cuenta segura
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            {showBiometricOption && (
              <Button
                title={`Iniciar sesión con ${BiometricService.getBiometricName()}`}
                onPress={handleBiometricLogin}
                variant="primary"
                size="large"
                style={styles.biometricButton}
              />
            )}

            {showBiometricOption && (
              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>o continúa con</Text>
                <View style={styles.dividerLine} />
              </View>
            )}

            <Button
              title="Iniciar con Email y Contraseña"
              onPress={() => setShowEmailForm(true)}
              variant="primary"
              size="large"
              style={styles.emailButton}
            />

            <Button
              title="Continuar con Google"
              onPress={() => handleLogin('google')}
              variant="outline"
              size="large"
              loading={loadingProvider === 'google'}
              style={styles.socialButton}
            />

            <Button
              title="Continuar con Facebook"
              onPress={() => handleLogin('facebook')}
              variant="outline"
              size="large"
              loading={loadingProvider === 'facebook'}
              style={styles.socialButton}
            />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Autenticación segura con protección biométrica
            </Text>
          </View>
        </View>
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
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  title: {
    ...typography.h2,
    color: colors.grey['900'],
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.b1,
    color: colors.grey['600'],
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  buttonContainer: {
    gap: 16,
  },
  formContainer: {
    gap: 24,
  },
  inputContainer: {
    gap: 8,
  },
  inputLabel: {
    ...typography.b2,
    color: colors.grey['700'],
    fontWeight: '500',
  },
  textInput: {
    ...typography.b1,
    borderWidth: 1,
    borderColor: colors.grey['300'],
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white['100'],
    color: colors.grey['900'],
  },
  loginButton: {
    backgroundColor: colors.primary['700'],
    marginTop: 8,
  },
  emailButton: {
    backgroundColor: colors.primary['600'],
  },
  biometricButton: {
    backgroundColor: colors.primary['700'],
  },
  socialButton: {
    borderColor: colors.grey['300'],
  },
  backButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  backButtonText: {
    ...typography.b2,
    color: colors.primary['600'],
    fontWeight: '500',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.grey['300'],
  },
  dividerText: {
    ...typography.c1,
    color: colors.grey['500'],
    paddingHorizontal: 16,
  },
  footer: {
    alignItems: 'center',
    marginTop: 48,
  },
  footerText: {
    ...typography.c1,
    color: colors.grey['500'],
    textAlign: 'center',
  },
});