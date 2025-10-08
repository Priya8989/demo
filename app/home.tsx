import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, ActivityIndicator, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Search, LogOut, Sparkles } from 'lucide-react-native';
import { router } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';
import { searchEvents } from '../services/eventService';
import { Event } from '../types/event';
import EventCard from '../components/EventCard';
import EmptyState from '../components/EmptyState';
import type { RelativePathString } from 'expo-router';


export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const { user, signOut } = useAuth();

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    setLoading(true);
    const result = await searchEvents();
    if (result.success) {
      setEvents(result.data);
    }
    setLoading(false);
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    setSearching(true);
    const result = await searchEvents(query);
    if (result.success) {
      setEvents(result.data);
    }
    setSearching(false);
  };

  // const handleLogout = async () => {
  //   await signOut();
  //   router.replace('/login');
  // };

 const handleLogout = async () => {
  await signOut();
  router.replace('/login' as RelativePathString);
};

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#f8fafc', '#e2e8f0']}
        style={styles.gradient}
      />

      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <View style={styles.titleContainer}>
                <Sparkles size={28} color="#3b82f6" />
                <Text style={styles.title}>Discover Events</Text>
              </View>
              <Text style={styles.subtitle}>Welcome, {user?.email?.split('@')[0]}</Text>
            </View>
            <Pressable onPress={handleLogout} style={styles.logoutButton}>
              <LogOut size={22} color="#ef4444" />
            </Pressable>
          </View>

          <View style={styles.searchContainer}>
            <View style={styles.searchIcon}>
              <Search size={20} color="#64748b" />
            </View>
            <TextInput
              style={styles.searchInput}
              placeholder="Search events by title, location, category..."
              placeholderTextColor="#94a3b8"
              value={searchQuery}
              onChangeText={handleSearch}
            />
          </View>
        </Animated.View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#3b82f6" />
            <Text style={styles.loadingText}>Loading amazing events...</Text>
          </View>
        ) : events.length === 0 ? (
          <EmptyState />
        ) : (
          <FlatList
            data={events}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item, index }) => <EventCard event={item} index={index} />}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <Animated.View entering={FadeInDown.delay(200).springify()}>
                <Text style={styles.resultsText}>
                  {searching ? 'Searching...' : `${events.length} Events Found`}
                </Text>
              </Animated.View>
            }
          />
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  logoutButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 52,
    fontSize: 16,
    color: '#0f172a',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  loadingText: {
    fontSize: 16,
    color: '#64748b',
    marginTop: 8,
  },
  listContent: {
    paddingTop: 8,
    paddingBottom: 24,
  },
  resultsText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 16,
    marginLeft: 16,
  },
});
