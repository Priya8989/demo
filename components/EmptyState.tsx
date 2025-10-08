import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SearchX } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function EmptyState() {
  return (
    <Animated.View entering={FadeInDown.delay(200)} style={styles.container}>
      <View style={styles.iconContainer}>
        <SearchX size={64} color="#64748b" />
      </View>
      <Text style={styles.title}>No Events Found</Text>
      <Text style={styles.subtitle}>Try searching with different keywords</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 60,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(100, 116, 139, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
  },
});
