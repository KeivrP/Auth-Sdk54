import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { AuthTokens, User } from '../types/auth';

const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_DATA: 'user_data',
  BIOMETRIC_ENABLED: 'biometric_enabled',
  EXPIRES_AT: 'expires_at',
};

export class SecureStorageService {
  // Web fallback using localStorage
  private static async setItemWeb(key: string, value: string): Promise<void> {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(key, value);
    }
  }

  private static async getItemWeb(key: string): Promise<string | null> {
    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.getItem(key);
    }
    return null;
  }

  private static async deleteItemWeb(key: string): Promise<void> {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(key);
    }
  }

  static async storeTokens(tokens: AuthTokens): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        await this.setItemWeb(STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken);
        await this.setItemWeb(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
        await this.setItemWeb(STORAGE_KEYS.EXPIRES_AT, tokens.expiresAt.toString());
      } else {
        await SecureStore.setItemAsync(STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken);
        await SecureStore.setItemAsync(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
        await SecureStore.setItemAsync(STORAGE_KEYS.EXPIRES_AT, tokens.expiresAt.toString());
      }
    } catch (error) {
      console.error('Error storing tokens:', error);
      throw new Error('Failed to store authentication tokens');
    }
  }

  static async getTokens(): Promise<AuthTokens | null> {
    try {
      let accessToken: string | null;
      let refreshToken: string | null;
      let expiresAt: string | null;

      if (Platform.OS === 'web') {
        accessToken = await this.getItemWeb(STORAGE_KEYS.ACCESS_TOKEN);
        refreshToken = await this.getItemWeb(STORAGE_KEYS.REFRESH_TOKEN);
        expiresAt = await this.getItemWeb(STORAGE_KEYS.EXPIRES_AT);
      } else {
        accessToken = await SecureStore.getItemAsync(STORAGE_KEYS.ACCESS_TOKEN);
        refreshToken = await SecureStore.getItemAsync(STORAGE_KEYS.REFRESH_TOKEN);
        expiresAt = await SecureStore.getItemAsync(STORAGE_KEYS.EXPIRES_AT);
      }

      if (!accessToken || !refreshToken || !expiresAt) {
        return null;
      }

      return {
        accessToken,
        refreshToken,
        expiresAt: parseInt(expiresAt, 10),
      };
    } catch (error) {
      console.error('Error retrieving tokens:', error);
      return null;
    }
  }

  static async storeUser(user: User): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        await this.setItemWeb(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
      } else {
        await SecureStore.setItemAsync(STORAGE_KEYS.USER_DATA, JSON.stringify(user));
      }
    } catch (error) {
      console.error('Error storing user data:', error);
      throw new Error('Failed to store user data');
    }
  }

  static async getUser(): Promise<User | null> {
    try {
      let userData: string | null;
      
      if (Platform.OS === 'web') {
        userData = await this.getItemWeb(STORAGE_KEYS.USER_DATA);
      } else {
        userData = await SecureStore.getItemAsync(STORAGE_KEYS.USER_DATA);
      }
      
      if (!userData) return null;
      
      return JSON.parse(userData);
    } catch (error) {
      console.error('Error retrieving user data:', error);
      return null;
    }
  }

  static async setBiometricEnabled(enabled: boolean): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        await this.setItemWeb(STORAGE_KEYS.BIOMETRIC_ENABLED, enabled.toString());
      } else {
        await SecureStore.setItemAsync(STORAGE_KEYS.BIOMETRIC_ENABLED, enabled.toString());
      }
    } catch (error) {
      console.error('Error setting biometric preference:', error);
      throw new Error('Failed to store biometric preference');
    }
  }

  static async isBiometricEnabled(): Promise<boolean> {
    try {
      // Biometric authentication is not supported on web
      if (Platform.OS === 'web') {
        return false;
      }
      
      const enabled = await SecureStore.getItemAsync(STORAGE_KEYS.BIOMETRIC_ENABLED);
      return enabled === 'true';
    } catch (error) {
      console.error('Error retrieving biometric preference:', error);
      return false;
    }
  }

  static async clearAll(): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        await Promise.all(
          Object.values(STORAGE_KEYS).map(key => 
            this.deleteItemWeb(key)
          )
        );
      } else {
        await Promise.all(
          Object.values(STORAGE_KEYS).map(key => 
            SecureStore.deleteItemAsync(key)
          )
        );
      }
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw new Error('Failed to clear secure storage');
    }
  }
}