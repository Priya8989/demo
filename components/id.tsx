import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { searchEvents } from '../services/eventService';
import { Event } from '../types/event';
import { moderateScale, verticalScale, scale } from 'react-native-size-matters';

const scaleFont = (size: number) => (scale(size));

export default function EventDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvent();
  }, [id]);

  const loadEvent = async () => {
    setLoading(true);
    const result = await searchEvents(); // or create a `getEventById` API
    if (result.success) {
      const selectedEvent = result.data.find((e: Event) => e.id.toString() === id);
      setEvent(selectedEvent || null);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={styles.loadingText}>Loading event details...</Text>
      </View>
    );
  }

  if (!event) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Event not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.category}>{event.category}</Text>
      <Text style={styles.location}>Location: {event.location}</Text>
      <Text style={styles.date}>Date: {event.date}</Text>
      <Text style={styles.description}>{event.description}</Text>
      {/* Add more fields if you have */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: moderateScale(16) },
  title: { fontSize: scaleFont(24), fontWeight: '700', color: '#0f172a', marginBottom: verticalScale(8) },
  category: { fontSize: scaleFont(16), fontWeight: '500', color: '#3b82f6', marginBottom: verticalScale(4) },
  location: { fontSize: scaleFont(14), color: '#64748b', marginBottom: verticalScale(4) },
  date: { fontSize: scaleFont(14), color: '#64748b', marginBottom: verticalScale(16) },
  description: { fontSize: scaleFont(16), color: '#0f172a' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { fontSize: scaleFont(16), color: '#64748b', marginTop: verticalScale(8) },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: scaleFont(16), color: '#64748b' },
});
