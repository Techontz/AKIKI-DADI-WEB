import { Timestamp } from 'firebase/firestore';
import { ArtistStats, BookingRequest } from '../types';

export const ARTIST_STATS: ArtistStats = {
  countries: 24,
  totalShows: 350,
  yearsActive: 8,
};

export const MOCK_BOOKINGS: BookingRequest[] = [
  {
    id: '1',
    fullName: 'John Smith',
    email: 'john@example.com',
    country: 'Germany',
    city: 'Munich',
    eventType: 'Festival',
    eventDate: '2026-08-15',
    message: 'We want to book Akiki for the summer festival.',
    createdAt: Timestamp.fromDate(new Date('2024-05-01')),
  },
];
