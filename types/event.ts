export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  category: string;
  price: number;
  posterUrl: string;
  organizer: string;
  availableSeats: number;
}

export interface EventsResponse {
  success: boolean;
  data: Event[];
  count: number;
}
