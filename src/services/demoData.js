// src/services/demoData.js
// Demo data for events and talents - NO JSX, just data

export const demoEvents = [
  {
    id: 'event-1',
    title: 'Kakuma Music Festival 2024',
    description: 'Join us for an amazing evening of music and dance featuring the best talents from Kakuma Refugee Camp. This event will showcase emerging artists, live bands, and traditional performances from various communities.',
    category: 'Music',
    date: '2024-12-15T18:00:00',
    time: '6:00 PM',
    endTime: '10:00 PM',
    location: 'Zone 1',
    venue: 'Community Center Main Hall',
    imageUrl: 'https://picsum.photos/id/29/800/400',
    capacity: 500,
    organizer: {
      id: 'org-1',
      name: 'Kakuma Arts Council',
      email: 'arts@kakuma.org',
      phone: '+254 712 345 678',
      bio: 'Promoting arts and culture in Kakuma since 2018'
    },
    isApproved: true,
    createdAt: '2024-11-01T10:00:00'
  },
  {
    id: 'event-2',
    title: 'Dance Battle Championship',
    description: 'The ultimate dance competition where the best dancers compete for the championship title. Categories include hip-hop, traditional, and contemporary dance. Register now to participate or come as a spectator!',
    category: 'Dance',
    date: '2024-12-20T14:00:00',
    time: '2:00 PM',
    endTime: '8:00 PM',
    location: 'Zone 2',
    venue: 'Sports Ground',
    imageUrl: 'https://picsum.photos/id/20/800/400',
    capacity: 800,
    organizer: {
      id: 'org-2',
      name: 'Kakuma Youth Initiative',
      email: 'youth@kakuma.org',
      phone: '+254 723 456 789',
      bio: 'Empowering youth through sports and arts'
    },
    isApproved: true,
    createdAt: '2024-11-05T10:00:00'
  },
  {
    id: 'event-3',
    title: 'Art Exhibition: Colors of Hope',
    description: 'An exhibition showcasing paintings, drawings, and sculptures from talented artists in Kakuma. Come support local artists and purchase unique artwork. All proceeds go to the artists.',
    category: 'Art',
    date: '2024-12-10T10:00:00',
    time: '10:00 AM',
    endTime: '5:00 PM',
    location: 'Zone 3',
    venue: 'Art Gallery Space',
    imageUrl: 'https://picsum.photos/id/30/800/400',
    capacity: 300,
    organizer: {
      id: 'org-1',
      name: 'Kakuma Arts Council',
      email: 'arts@kakuma.org',
      phone: '+254 712 345 678',
      bio: 'Promoting arts and culture in Kakuma since 2018'
    },
    isApproved: true,
    createdAt: '2024-11-10T10:00:00'
  },
  {
    id: 'event-4',
    title: 'Football Tournament: Unity Cup',
    description: 'Annual football tournament bringing together teams from all zones. Join us for exciting matches and celebrate community unity through sports. Teams can register, and spectators are welcome!',
    category: 'Sports',
    date: '2024-12-25T08:00:00',
    time: '8:00 AM',
    endTime: '6:00 PM',
    location: 'Zone 4',
    venue: 'Stadium Field',
    imageUrl: 'https://picsum.photos/id/14/800/400',
    capacity: 1000,
    organizer: {
      id: 'org-2',
      name: 'Kakuma Youth Initiative',
      email: 'youth@kakuma.org',
      phone: '+254 723 456 789',
      bio: 'Empowering youth through sports and arts'
    },
    isApproved: true,
    createdAt: '2024-11-15T10:00:00'
  },
  {
    id: 'event-5',
    title: 'Theater Performance: Stories from Kakuma',
    description: 'A powerful theatrical performance telling the stories of resilience, hope, and community in Kakuma. Written and performed by local youth actors. A must-see production!',
    category: 'Acting',
    date: '2024-12-18T19:00:00',
    time: '7:00 PM',
    endTime: '9:30 PM',
    location: 'Zone 1',
    venue: 'Community Theater',
    imageUrl: 'https://picsum.photos/id/32/800/400',
    capacity: 400,
    organizer: {
      id: 'org-3',
      name: 'Kakuma Theater Group',
      email: 'theater@kakuma.org',
      phone: '+254 734 567 890',
      bio: 'Bringing stories to life through theater'
    },
    isApproved: true,
    createdAt: '2024-11-20T10:00:00'
  },
  {
    id: 'event-6',
    title: 'New Year\'s Eve Celebration',
    description: 'Join us for a spectacular New Year\'s Eve celebration with live music, dance performances, and fireworks. Family-friendly event open to everyone. Food and drinks available.',
    category: 'Music',
    date: '2024-12-31T20:00:00',
    time: '8:00 PM',
    endTime: '1:00 AM',
    location: 'Zone 2',
    venue: 'Central Square',
    imageUrl: 'https://picsum.photos/id/15/800/400',
    capacity: 2000,
    organizer: {
      id: 'org-1',
      name: 'Kakuma Arts Council',
      email: 'arts@kakuma.org',
      phone: '+254 712 345 678',
      bio: 'Promoting arts and culture in Kakuma since 2018'
    },
    isApproved: true,
    createdAt: '2024-11-25T10:00:00'
  }
];

export const demoTalents = [
  {
    id: 'talent-1',
    name: 'Grace Akinyi',
    email: 'grace@example.com',
    category: 'Music',
    age: 23,
    location: 'Zone 1',
    bio: 'Grace is a talented singer and songwriter from South Sudan. She has been singing since childhood and has performed at various community events. Her music blends traditional African rhythms with contemporary sounds.',
    skills: ['Singing', 'Songwriting', 'Guitar', 'Keyboard'],
    profilePhoto: 'https://picsum.photos/id/64/200/200',
    coverPhoto: 'https://picsum.photos/id/29/1200/400',
    videos: ['https://www.w3schools.com/html/mov_bbb.mp4'],
    images: ['https://picsum.photos/id/10/400/400', 'https://picsum.photos/id/11/400/400'],
    achievements: ['Winner - Kakuma Got Talent 2023', 'Performed at UNHCR Event', 'Released 3 singles'],
    phone: '+254 712 345 678',
    social: {
      instagram: 'https://instagram.com',
      twitter: 'https://twitter.com'
    },
    isApproved: true
  },
  {
    id: 'talent-2',
    name: 'John Deng',
    email: 'john@example.com',
    category: 'Dance',
    age: 21,
    location: 'Zone 2',
    bio: 'Professional dancer specializing in hip-hop and breakdance. John has represented Kakuma in regional dance competitions and leads a dance crew of 15 talented youth.',
    skills: ['Hip-Hop', 'Breakdance', 'Choreography', 'Contemporary'],
    profilePhoto: 'https://picsum.photos/id/91/200/200',
    coverPhoto: 'https://picsum.photos/id/20/1200/400',
    videos: ['https://www.w3schools.com/html/mov_bbb.mp4'],
    images: ['https://picsum.photos/id/12/400/400', 'https://picsum.photos/id/13/400/400'],
    achievements: ['2nd Place - Regional Dance Competition 2024', 'Choreographer of the Year 2023'],
    phone: '+254 723 456 789',
    social: {
      instagram: 'https://instagram.com'
    },
    isApproved: true
  },
  {
    id: 'talent-3',
    name: 'Sarah Makena',
    email: 'sarah@example.com',
    category: 'Art',
    age: 25,
    location: 'Zone 3',
    bio: 'Visual artist specializing in painting and digital art. Sarah\'s work has been featured in international exhibitions and focuses on themes of hope, resilience, and community.',
    skills: ['Painting', 'Digital Art', 'Sculpture', 'Drawing'],
    profilePhoto: 'https://picsum.photos/id/65/200/200',
    coverPhoto: 'https://picsum.photos/id/30/1200/400',
    images: ['https://picsum.photos/id/14/400/400', 'https://picsum.photos/id/15/400/400'],
    achievements: ['Exhibited at Nairobi Art Gallery', 'Artist Residency - 2024'],
    phone: '+254 734 567 890',
    social: {
      instagram: 'https://instagram.com',
      twitter: 'https://twitter.com'
    },
    isApproved: true
  },
  {
    id: 'talent-4',
    name: 'Michael Odhiambo',
    email: 'michael@example.com',
    category: 'Sports',
    age: 22,
    location: 'Zone 4',
    bio: 'Professional footballer and coach. Michael captains the Zone 4 football team and runs free training sessions for youth in his community.',
    skills: ['Football', 'Coaching', 'Fitness Training', 'Team Leadership'],
    profilePhoto: 'https://picsum.photos/id/66/200/200',
    coverPhoto: 'https://picsum.photos/id/14/1200/400',
    videos: ['https://www.w3schools.com/html/mov_bbb.mp4'],
    images: ['https://picsum.photos/id/16/400/400', 'https://picsum.photos/id/17/400/400'],
    achievements: ['Team Captain - Unity Cup Winners 2024', 'Best Player Award 2023'],
    phone: '+254 745 678 901',
    social: {
      twitter: 'https://twitter.com'
    },
    isApproved: true
  },
  {
    id: 'talent-5',
    name: 'Amina Hassan',
    email: 'amina@example.com',
    category: 'Acting',
    age: 24,
    location: 'Zone 1',
    bio: 'Actress and playwright with a passion for telling stories that matter. Amina has performed in over 20 theatrical productions and leads drama workshops for youth.',
    skills: ['Acting', 'Playwriting', 'Directing', 'Voice Acting'],
    profilePhoto: 'https://picsum.photos/id/67/200/200',
    coverPhoto: 'https://picsum.photos/id/32/1200/400',
    images: ['https://picsum.photos/id/18/400/400', 'https://picsum.photos/id/19/400/400'],
    achievements: ['Best Actress - Community Theater Awards 2024', 'Playwright of the Year 2023'],
    phone: '+254 756 789 012',
    social: {
      instagram: 'https://instagram.com',
      facebook: 'https://facebook.com'
    },
    isApproved: true
  },
  {
    id: 'talent-6',
    name: 'David Omondi',
    email: 'david@example.com',
    category: 'Music',
    age: 26,
    location: 'Zone 2',
    bio: 'Producer and multi-instrumentalist. David runs a recording studio in Kakuma and mentors young musicians.',
    skills: ['Music Production', 'Guitar', 'Drums', 'Beat Making'],
    profilePhoto: 'https://picsum.photos/id/68/200/200',
    coverPhoto: 'https://picsum.photos/id/29/1200/400',
    videos: ['https://www.w3schools.com/html/mov_bbb.mp4'],
    images: ['https://picsum.photos/id/20/400/400'],
    achievements: ['Produced 5 albums', 'Mentored 30+ young artists'],
    phone: '+254 767 890 123',
    isApproved: true
  },
  {
    id: 'organizer-1',
    name: 'Alice Nyakio',
    email: 'organizer@example.com',
    category: 'Event Organization',
    age: 30,
    location: 'Zone 1',
    bio: 'Experienced event organizer who builds community festivals and workshops.',
    skills: ['Project Management', 'Marketing', 'Logistics'],
    profilePhoto: 'https://picsum.photos/id/80/200/200',
    coverPhoto: 'https://picsum.photos/id/55/1200/400',
    videos: [],
    images: [],
    achievements: ['Organized 10+ community events', 'Trusted by Kakuma partners'],
    phone: '+254 712 000 111',
    role: 'organizer',
    isApproved: true
  }
];

// Admin user credentials
export const adminUser = {
  id: 'admin-1',
  name: 'Admin User',
  email: 'admin@kyth.org',
  password: 'admin123',
  role: 'admin',
  isApproved: true
};

// Helper function to initialize demo data
export const initializeDemoData = () => {
  const existingEvents = JSON.parse(localStorage.getItem('demoEvents') || '[]');
  const mergedEvents = [...existingEvents];
  demoEvents.forEach((event) => {
    if (!mergedEvents.some((e) => e.id === event.id)) {
      mergedEvents.push(event);
    }
  });
  localStorage.setItem('demoEvents', JSON.stringify(mergedEvents));

  const existingTalents = JSON.parse(localStorage.getItem('demoTalents') || '[]');
  const mergedTalents = [...existingTalents];
  demoTalents.forEach((talent) => {
    if (!mergedTalents.some((t) => t.email === talent.email)) {
      mergedTalents.push(talent);
    }
  });
  localStorage.setItem('demoTalents', JSON.stringify(mergedTalents));
};