import admin from 'firebase-admin';
import fs from 'fs';

// Load service account
const serviceAccount = JSON.parse(
  fs.readFileSync('./firebase-admin.json', 'utf8')
);

// Initialize Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

async function seed() {
  console.log('🌱 Seeding Firestore with Admin SDK...');

  // ARTIST PROFILE
  await db.collection('artist').doc('profile').set({
    bio: 'Born in Dar es Salaam, Akiki Dadi blends East African sound with global production.',
    genre: 'Global Bongo / Afro-Fusion',
    hq: 'Berlin / Dar es Salaam',
    countries: 24,
    totalShows: 350,
    yearsActive: 8,
  });

  // SONGS
  await db.collection('songs').add({
    title: 'Safari Nights',
    releaseYear: 2023,
    youtubeUrl: 'https://youtube.com',
    spotifyUrl: 'https://spotify.com',
    appleMusicUrl: 'https://apple.com',
  });

  await db.collection('songs').add({
    title: 'Dar to Berlin',
    releaseYear: 2022,
    youtubeUrl: 'https://youtube.com',
    spotifyUrl: 'https://spotify.com',
  });

  // SHOWS
  await db.collection('shows').add({
    city: 'Berlin',
    country: 'Germany',
    venue: 'Club XYZ',
    date: '2026-05-20',
    status: 'Upcoming',
  });

  await db.collection('shows').add({
    city: 'Dar es Salaam',
    country: 'Tanzania',
    venue: 'Diamond Jubilee',
    date: '2025-12-10',
    status: 'Completed',
  });

  // ✅ BOOKINGS (THIS IS WHAT YOU ASKED FOR)
  await db.collection('bookings').add({
    fullName: 'John Smith',
    email: 'john@example.com',
    country: 'Germany',
    city: 'Munich',
    eventType: 'Festival',
    eventDate: '2026-08-15',
    message: 'We want to book Akiki Dadi for a summer festival in Munich.',
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  });

  await db.collection('bookings').add({
    fullName: 'Amina Hassan',
    email: 'amina@events.co.tz',
    country: 'Tanzania',
    city: 'Dar es Salaam',
    eventType: 'Private Event',
    eventDate: '2026-03-10',
    message: 'Private corporate event, full band performance required.',
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  });

  console.log('✅ Firestore seeded successfully');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});
