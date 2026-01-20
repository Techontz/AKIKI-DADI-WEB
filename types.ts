import { Timestamp } from 'firebase/firestore';

/* ================= BOOKINGS ================= */

// Used when CREATING a booking (form input)
export interface CreateBookingInput {
  fullName: string;
  email: string;
  country: string;
  city: string;
  eventType: string;
  eventDate: string;
  message: string;
}

// Used when READING booking from Firestore
export interface BookingRequest extends CreateBookingInput {
  id: string;
  createdAt: Timestamp;
}

/* ================= MUSIC ================= */

export interface Song {
  id: string;
  title: string;
  releaseYear: number;
  youtubeUrl?: string;
  spotifyUrl?: string;
  appleMusicUrl?: string;
  thumbnailUrl?: string;
}

/* ================= SHOWS ================= */

export enum ShowStatus {
  UPCOMING = 'Upcoming',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled',
}

export interface Show {
  id: string;
  date: string;
  city: string;
  country: string;
  venue: string;
  status: ShowStatus;
  infoLink?: string;
}

/* ================= STATS ================= */

export interface ArtistStats {
  countries: number;
  totalShows: number;
  yearsActive: number;
}
