import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AuthContextType, AuthState, AuthTokens, User } from '../types/auth';
import { SecureStorageService } from '../services/secureStorage';
import { BiometricService } from '../services/biometric';
import { AuthService } from '../services/authService';

const initialState: AuthState = {
  user: null,
  tokens: null,
  isLoading: true,
  isAuthenticated: false,
  biometricEnabled: false,
};

// Datos quemados para testing (remover cuando tengas backend)
const DEMO_USERS = [
  {
    id: '1',
    email: 'demo@ejemplo.com',
    name: 'Usuario Demo',
    avatar: undefined,
    password: '123456'
  },
  {
    id: '2',
    email: 'test@test.com',
    name: 'Usuario Test',
    avatar: undefined,
    password: 'password'
  }
];

const DEMO_TOKENS: AuthTokens = {
  accessToken: 'demo_access_token_12345',
  refreshToken: 'demo_refresh_token_67890',
  expiresAt: Date.now() + (24 * 60 * 60 * 1000), // 24 horas desde ahora
};

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, setState] = useState<AuthState>(initialState);
  const refreshIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTokenRefresh = (tokens: AuthTokens) => {
    if (refreshIntervalRef.current) {
      clearInterval(refreshIntervalRef.current);
    }

    // Refresh cada 15 minutos (900,000 ms)
    refreshIntervalRef.current = setInterval(async () => {
      try {
        const newTokens = await AuthService.refreshTokens(tokens.refreshToken);
        await SecureStorageService.storeTokens(newTokens);
        setState(prev => ({
          ...prev,
          tokens: newTokens,
        }));
      } catch (error) {
        console.error('Token refresh failed:', error);
        await logout();
      }
    }, 15 * 60 * 1000); // 15 minutos
  };

  const stopTokenRefresh = () => {
    if (refreshIntervalRef.current) {
      clearInterval(refreshIntervalRef.current);
      refreshIntervalRef.current = null;
    }
  };

  const login = async (provider: 'google' | 'facebook'): Promise<void> => {
    try {
      setState(prev => ({ ...prev, isLoading: true }));

      // Simulación con datos quemados - remover cuando tengas backend real
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simular delay de red

      const demoUser = DEMO_USERS[0]; // Usar primer usuario demo
      const user: User = {
        id: demoUser.id,
        email: demoUser.email,
        name: demoUser.name,
        avatar: demoUser.avatar,
        provider,
      };

      await SecureStorageService.storeTokens(DEMO_TOKENS);
      await SecureStorageService.storeUser(user);

      setState(prev => ({
        ...prev,
        user,
        tokens: DEMO_TOKENS,
        isAuthenticated: true,
        isLoading: false,
      }));

      startTokenRefresh(DEMO_TOKENS);

      // TODO: Reemplazar con llamada real al backend
      /*
      let result;
      if (provider === 'google') {
        result = await AuthService.authenticateWithGoogle();
      } else {
        result = await AuthService.authenticateWithFacebook();
      }

      const { tokens, user } = result;

      await SecureStorageService.storeTokens(tokens);
      await SecureStorageService.storeUser(user);

      setState(prev => ({
        ...prev,
        user,
        tokens,
        isAuthenticated: true,
        isLoading: false,
      }));

      startTokenRefresh(tokens);
      */
    } catch (error) {
      console.error('Login failed:', error);
      setState(prev => ({ ...prev, isLoading: false }));
      throw error;
    }
  };

  const loginWithEmail = async (email: string, password: string): Promise<void> => {
    try {
      setState(prev => ({ ...prev, isLoading: true }));

      // Simulación con datos quemados - remover cuando tengas backend real
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simular delay de red

      const foundUser = DEMO_USERS.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (!foundUser) {
        throw new Error('Credenciales inválidas');
      }

      const user: User = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        avatar: foundUser.avatar,
        provider: 'email',
      };

      await SecureStorageService.storeTokens(DEMO_TOKENS);
      await SecureStorageService.storeUser(user);

      setState(prev => ({
        ...prev,
        user,
        tokens: DEMO_TOKENS,
        isAuthenticated: true,
        isLoading: false,
      }));

      startTokenRefresh(DEMO_TOKENS);

      // TODO: Reemplazar con llamada real al backend
      /*
      const result = await AuthService.authenticateWithEmail(email, password);
      const { tokens, user } = result;

      await SecureStorageService.storeTokens(tokens);
      await SecureStorageService.storeUser(user);

      setState(prev => ({
        ...prev,
        user,
        tokens,
        isAuthenticated: true,
        isLoading: false,
      }));

      startTokenRefresh(tokens);
      */
    } catch (error) {
      console.error('Email login failed:', error);
      setState(prev => ({ ...prev, isLoading: false }));
      throw error;
    }
  };

  const loginWithBiometric = async (): Promise<void> => {
    try {
      const biometricEnabled = await SecureStorageService.isBiometricEnabled();
      if (!biometricEnabled) {
        throw new Error('Biometric authentication not enabled');
      }

      const authenticated = await BiometricService.authenticate(
        'Use your biometric to sign in'
      );

      if (!authenticated) {
        throw new Error('Biometric authentication failed');
      }

      // Recuperar datos almacenados
      const [storedTokens, storedUser] = await Promise.all([
        SecureStorageService.getTokens(),
        SecureStorageService.getUser(),
      ]);

      if (!storedTokens || !storedUser) {
        throw new Error('No stored authentication data found');
      }

      // Verificar si el token necesita refresh
      const now = Date.now();
      let currentTokens = storedTokens;

      if (currentTokens.expiresAt <= now) {
        currentTokens = await AuthService.refreshTokens(currentTokens.refreshToken);
        await SecureStorageService.storeTokens(currentTokens);
      }

      setState({
        user: storedUser,
        tokens: currentTokens,
        isAuthenticated: true,
        isLoading: false,
        biometricEnabled: true,
      });

      startTokenRefresh(currentTokens);
    } catch (error) {
      console.error('Biometric login failed:', error);
      setState(prev => ({ ...prev, isLoading: false }));
      throw error;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      stopTokenRefresh();
      await SecureStorageService.clearAll();
      setState({ ...initialState, isLoading: false });
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const enableBiometric = async (): Promise<void> => {
    try {
      const isAvailable = await BiometricService.isAvailable();
      if (!isAvailable) {
        throw new Error('Biometric authentication not available');
      }

      const authenticated = await BiometricService.authenticate(
        'Enable biometric authentication for future logins'
      );

      if (authenticated) {
        await SecureStorageService.setBiometricEnabled(true);
        setState(prev => ({ ...prev, biometricEnabled: true }));
      }
    } catch (error) {
      console.error('Enable biometric failed:', error);
      throw error;
    }
  };

  const disableBiometric = async (): Promise<void> => {
    try {
      await SecureStorageService.setBiometricEnabled(false);
      setState(prev => ({ ...prev, biometricEnabled: false }));
    } catch (error) {
      console.error('Disable biometric failed:', error);
      throw error;
    }
  };

  const initializeAuth = async () => {
    try {
      const [storedTokens, storedUser, biometricEnabled] = await Promise.all([
        SecureStorageService.getTokens(),
        SecureStorageService.getUser(),
        SecureStorageService.isBiometricEnabled(),
      ]);

      if (storedTokens && storedUser) {
        // Verificar si el token necesita refresh
        const now = Date.now();
        let currentTokens = storedTokens;

        if (currentTokens.expiresAt <= now) {
          try {
            currentTokens = await AuthService.refreshTokens(currentTokens.refreshToken);
            await SecureStorageService.storeTokens(currentTokens);
          } catch (refreshError) {
            // Si no se puede refrescar, hacer logout
            await SecureStorageService.clearAll();
            setState(prev => ({ ...prev, isLoading: false }));
            return;
          }
        }

        setState({
          user: storedUser,
          tokens: currentTokens,
          isAuthenticated: true,
          isLoading: false,
          biometricEnabled,
        });

        startTokenRefresh(currentTokens);
      } else {
        setState(prev => ({ ...prev, isLoading: false }));
      }
    } catch (error) {
      console.error('Auth initialization failed:', error);
      setState(prev => ({ ...prev, isLoading: false }));
    }
  };

  useEffect(() => {
    initializeAuth();

    return () => {
      stopTokenRefresh();
    };
  }, []);

  const contextValue: AuthContextType = {
    ...state,
    login,
    loginWithEmail,
    loginWithBiometric,
    logout,
    enableBiometric,
    disableBiometric,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};