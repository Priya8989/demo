  import React, { createContext, useContext, useState, useEffect } from 'react';
  import { MMKV } from 'react-native-mmkv';
import AsyncStorage from '@react-native-async-storage/async-storage';

// User interface
interface User {
  id: string;
  email: string;
}

// Context type
interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Load current user from AsyncStorage
  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('@current_user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Error loading user from storage:', error);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, []);

  // Sign In
  const signIn = async (email: string, password: string) => {
    try {
      const storedUsers = await AsyncStorage.getItem('@users');
      const users: any[] = storedUsers ? JSON.parse(storedUsers) : [];

      const existingUser = users.find(
        (u) => u.email === email && u.password === password
      );

      if (!existingUser) return { error: 'Invalid email or password' };

      const currentUser: User = { id: existingUser.id, email: existingUser.email };
      setUser(currentUser);
      await AsyncStorage.setItem('@current_user', JSON.stringify(currentUser));

      return {};
    } catch (error: any) {
      return { error: error.message };
    }
  };

  // Sign Up
  const signUp = async (email: string, password: string) => {
    try {
      const storedUsers = await AsyncStorage.getItem('@users');
      const users: any[] = storedUsers ? JSON.parse(storedUsers) : [];

      const existingUser = users.find((u) => u.email === email);
      if (existingUser) return { error: 'Email already exists' };

      const newUser = { id: Date.now().toString(), email, password };
      users.push(newUser);
      await AsyncStorage.setItem('@users', JSON.stringify(users));

      const currentUser: User = { id: newUser.id, email: newUser.email };
      setUser(currentUser);
      await AsyncStorage.setItem('@current_user', JSON.stringify(currentUser));

      return {};
    } catch (error: any) {
      return { error: error.message };
    }
  };

  // Sign Out
  const signOut = async () => {
    setUser(null);
    await AsyncStorage.removeItem('@current_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use AuthContext
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}