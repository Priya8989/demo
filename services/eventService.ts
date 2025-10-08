import { EventsResponse } from '../types/event';

const API_URL = 'https://dummy-event.onrender.com/api/events/search';

export async function searchEvents(keyword: string = ''): Promise<EventsResponse> {
  try {
    const url = keyword ? `${API_URL}?keyword=${encodeURIComponent(keyword)}` : API_URL;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Failed to fetch events');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching events:', error);
    return { success: false, data: [], count: 0 };
  }
}
