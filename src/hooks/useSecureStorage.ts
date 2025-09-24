import { useState, useEffect } from 'react';
import { SecureStorageService } from '../services/secureStorage';

export const useSecureStorage = <T>(key: string, initialValue: T) => {
  const [value, setValue] = useState<T>(initialValue);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadValue = async () => {
      try {
        const storedValue = await SecureStorageService.getTokens();
        if (storedValue) {
          setValue(storedValue as T);
        }
      } catch (error) {
        console.error('Error loading from secure storage:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadValue();
  }, [key]);

  const updateValue = async (newValue: T) => {
    try {
      setValue(newValue);
      // Implement specific storage logic based on your needs
    } catch (error) {
      console.error('Error updating secure storage:', error);
    }
  };

  return [value, updateValue, isLoading] as const;
};