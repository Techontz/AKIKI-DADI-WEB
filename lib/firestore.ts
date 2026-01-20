import {
    collection,
    getDocs,
    getDoc,
    doc,
    addDoc,
    updateDoc,
    serverTimestamp,
  } from 'firebase/firestore';
  import { db } from './firebase';
  import { Song, Show, BookingRequest, CreateBookingInput } from '../types';
  
  /* =======================
     ARTIST PROFILE
  ======================= */
  export const getArtistProfile = async () => {
    const snap = await getDoc(doc(db, 'artist', 'profile'));
    return snap.exists() ? snap.data() : null;
  };
  
  export const updateArtistProfile = async (data: any) => {
    return updateDoc(doc(db, 'artist', 'profile'), data);
  };
  
  /* =======================
     SONGS
  ======================= */
  export const getSongs = async (): Promise<Song[]> => {
    const snapshot = await getDocs(collection(db, 'songs'));
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Song[];
  };
  
  export const createSong = async (data: Omit<Song, 'id'>) => {
    return addDoc(collection(db, 'songs'), data);
  };
  
  /* =======================
     SHOWS
  ======================= */
  export const getShows = async (): Promise<Show[]> => {
    const snapshot = await getDocs(collection(db, 'shows'));
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    })) as Show[];
  };
  
  export const createShow = async (data: Omit<Show, 'id'>) => {
    return addDoc(collection(db, 'shows'), data);
  };
  
  /* =======================
     BOOKINGS
  ======================= */

/* ================= BOOKINGS ================= */

export const createBooking = async (data: CreateBookingInput) => {
  return addDoc(collection(db, 'bookings'), {
    ...data,
    createdAt: serverTimestamp(),
  });
};

export const getBookings = async (): Promise<BookingRequest[]> => {
  const snapshot = await getDocs(collection(db, 'bookings'));

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as Omit<BookingRequest, 'id'>),
  }));
};
