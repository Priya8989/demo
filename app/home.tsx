import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, ActivityIndicator, Pressable, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Search, LogOut, Sparkles } from 'lucide-react-native';
import { router } from 'expo-router';
import { useAuth } from '../contexts/AuthContext';
import { searchEvents } from '../services/eventService';
import { Event } from '../types/event';
import EventCard from '../components/EventCard';
import type { RelativePathString } from 'expo-router';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';

// Screen dimensions
const { width, height } = Dimensions.get('window');

// Helper to scale fonts
const scaleFont = (size: number) => (width / 375) * size;

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [allEvents, setAllEvents] = useState<Event[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, signOut } = useAuth();

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    setLoading(true);
    const result = await searchEvents();
    if (result.success) {
      setAllEvents(result.data);
      setEvents(result.data);
    }
    setLoading(false);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setEvents(allEvents);
      return;
    }
    const filtered = allEvents.filter((event) => {
      const lowerQuery = query.toLowerCase();
      return (
        event.title.toLowerCase().includes(lowerQuery) ||
        event.location.toLowerCase().includes(lowerQuery) ||
        event.category.toLowerCase().includes(lowerQuery)
      );
    });
    setEvents(filtered);
  };

  const handleLogout = async () => {
    await signOut();
    router.replace('/login' as RelativePathString);
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#f8fafc', '#e2e8f0']} style={styles.gradient} />

      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <View style={styles.titleContainer}>
                <Sparkles size={moderateScale(28)} color="#3b82f6" />
                <Text style={styles.title}>Discover Events</Text>
              </View>
              <Text style={styles.subtitle}>Welcome</Text>
            </View>
            <Pressable onPress={handleLogout} style={styles.logoutButton}>
              <LogOut size={moderateScale(22)} color="#ef4444" />
            </Pressable>
          </View>

          <View style={styles.searchContainer}>
            <View style={styles.searchIcon}>
              <Search size={moderateScale(20)} color="#64748b" />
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
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No results found for "{searchQuery}"</Text>
          </View>
        ) : (
          <FlatList
  data={events}
  keyExtractor={(item) => item.id.toString()}
  renderItem={({ item, index }) => (
    <Pressable onPress={() => router.push(`/event/${item.id}`)}>
      <EventCard event={item} index={index} />
    </Pressable>
  )}
  contentContainerStyle={styles.listContent}
  showsVerticalScrollIndicator={false}
  ListHeaderComponent={
    <Animated.View entering={FadeInDown.delay(200).springify()}>
      <Text style={styles.resultsText}>{`${events.length} Events Found`}</Text>
    </Animated.View>
  }
/>

        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
  safeArea: { flex: 1 },
  header: { paddingHorizontal: moderateScale(16), paddingBottom: verticalScale(16) },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: verticalScale(20),
  },
  titleContainer: { flexDirection: 'row', alignItems: 'center', gap: moderateScale(8) },
  title: { fontSize: scaleFont(28), fontWeight: '700', color: '#0f172a' },
  subtitle: { fontSize: scaleFont(14), color: '#64748b', marginTop: verticalScale(4) },
  logoutButton: {
    width: verticalScale(44),
    height: verticalScale(44),
    borderRadius: verticalScale(22),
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
    borderRadius: moderateScale(16),
    paddingHorizontal: moderateScale(16),
    height: verticalScale(52),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  searchIcon: { marginRight: moderateScale(8) },
  searchInput: { flex: 1, fontSize: scaleFont(16), color: '#0f172a' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: verticalScale(16) },
  loadingText: { fontSize: scaleFont(16), color: '#64748b', marginTop: verticalScale(8) },
  listContent: { paddingTop: verticalScale(8), paddingBottom: verticalScale(24) },
  resultsText: { fontSize: scaleFont(16), fontWeight: '600', color: '#475569', marginBottom: verticalScale(16), marginLeft: moderateScale(16) },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: scaleFont(16), color: '#64748b', textAlign: 'center', paddingHorizontal: moderateScale(20) },
});
