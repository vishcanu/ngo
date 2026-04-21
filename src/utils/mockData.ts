import type { NGO, School, Student, Opportunity, Activity, SchoolStudent, NgoPartnership, VolunteerApplication } from '../types';

export const ngos: NGO[] = [
  {
    id: 'ngo-1',
    name: 'Green Earth Foundation',
    logo: '🌍',
    description: 'Working towards a sustainable future through community-driven environmental projects.',
    location: 'Bangalore, India',
    website: 'https://greenearth.org',
  },
  {
    id: 'ngo-2',
    name: 'Teach For Tomorrow',
    logo: '📚',
    description: 'Empowering underprivileged children through quality education and mentorship.',
    location: 'Mumbai, India',
    website: 'https://teachfortomorrow.org',
  },
  {
    id: 'ngo-3',
    name: 'HealthFirst Initiative',
    logo: '🏥',
    description: 'Providing healthcare access to rural communities across India.',
    location: 'Delhi, India',
    website: 'https://healthfirst.org',
  },
  {
    id: 'ngo-4',
    name: 'PawsCare',
    logo: '🐾',
    description: 'Rescuing and rehabilitating stray animals in urban areas.',
    location: 'Chennai, India',
    website: 'https://pawscare.org',
  },
  {
    id: 'ngo-5',
    name: 'ArtReach',
    logo: '🎨',
    description: 'Bringing art and creativity to underserved communities.',
    location: 'Hyderabad, India',
    website: 'https://artreach.org',
  },
  {
    id: 'ngo-6',
    name: 'CleanWater Project',
    logo: '💧',
    description: 'Ensuring clean drinking water access in rural villages.',
    location: 'Pune, India',
    website: 'https://cleanwater.org',
  },
];

export const schools: School[] = [
  {
    id: 'school-1',
    name: 'Delhi Public School',
    logo: '🏫',
    location: 'New Delhi, India',
  },
  {
    id: 'school-2',
    name: 'Kendriya Vidyalaya',
    logo: '🏫',
    location: 'Bangalore, India',
  },
  {
    id: 'school-3',
    name: 'Ryan International',
    logo: '🏫',
    location: 'Mumbai, India',
  },
];

export const currentStudent: Student = {
  id: 'student-1',
  name: 'Arjun Sharma',
  avatar: '👤',
  school: schools[0],
  totalHours: 48,
  badges: [
    { id: 'b1', title: 'First Step', icon: '⭐', earnedAt: '2025-09-15' },
    { id: 'b2', title: '10 Hour Hero', icon: '🏅', earnedAt: '2025-10-20' },
    { id: 'b3', title: 'Team Player', icon: '🤝', earnedAt: '2025-11-05' },
    { id: 'b4', title: 'Eco Warrior', icon: '🌿', earnedAt: '2026-01-12' },
  ],
};

export const opportunities: Opportunity[] = [
  {
    id: 'opp-1',
    title: 'Tree Plantation Drive',
    description: 'Join us for a massive tree planting event in the city outskirts.',
    fullDescription:
      'Join Green Earth Foundation for a massive tree planting event in the Bangalore outskirts. We aim to plant 500 trees in a single day! Volunteers will learn about native species, proper planting techniques, and the importance of urban green cover. All materials will be provided. Refreshments included. Great for students looking to make a tangible environmental impact.',
    ngo: ngos[0],
    banner: '',
    tags: ['On-site', 'Weekend', 'Beginner'],
    hoursRequired: 6,
    date: '2026-05-10',
    location: 'Whitefield, Bangalore',
    spotsLeft: 23,
    totalSpots: 50,
    category: 'Environment',
  },
  {
    id: 'opp-2',
    title: 'Online Math Tutoring',
    description: 'Teach basic math to underprivileged children via video calls.',
    fullDescription:
      'Teach For Tomorrow is looking for enthusiastic student volunteers to tutor children (ages 8-12) in basic mathematics through weekly 1-hour video calls. No prior teaching experience needed — we provide training materials and lesson plans. A rewarding remote opportunity that fits around your school schedule. Minimum commitment: 4 weeks.',
    ngo: ngos[1],
    banner: '',
    tags: ['Remote', 'After School'],
    hoursRequired: 4,
    date: '2026-05-01',
    location: 'Online',
    spotsLeft: 12,
    totalSpots: 30,
    category: 'Education',
  },
  {
    id: 'opp-3',
    title: 'Health Camp Volunteer',
    description: 'Assist doctors at a free health camp for nearby villages.',
    fullDescription:
      'HealthFirst Initiative organizes monthly health camps in rural areas around Delhi. As a volunteer, you will help with patient registration, assist doctors during check-ups, distribute medicines, and spread health awareness. Full orientation will be provided on the day. A doctor or nurse will supervise at all times.',
    ngo: ngos[2],
    banner: '',
    tags: ['On-site', 'Weekend'],
    hoursRequired: 8,
    date: '2026-05-17',
    location: 'Faridabad, Delhi NCR',
    spotsLeft: 8,
    totalSpots: 20,
    category: 'Health',
  },
  {
    id: 'opp-4',
    title: 'Stray Animal Feeding',
    description: 'Help feed and provide water to stray animals in your locality.',
    fullDescription:
      'PawsCare runs daily feeding rounds across Chennai. Join our team of compassionate volunteers to feed, provide water, and do basic health checks on stray dogs and cats. We provide all the food and supplies. You just need to show up with a kind heart! Flexible timings — choose morning or evening slots.',
    ngo: ngos[3],
    banner: '',
    tags: ['On-site', 'Beginner'],
    hoursRequired: 3,
    date: '2026-04-28',
    location: 'T. Nagar, Chennai',
    spotsLeft: 15,
    totalSpots: 25,
    category: 'Animals',
  },
  {
    id: 'opp-5',
    title: 'Mural Painting Project',
    description: 'Paint creative murals at a government school to brighten it up.',
    fullDescription:
      'ArtReach is organizing a weekend mural painting event at a government primary school in Hyderabad. We want to transform dull walls into colorful, inspiring artwork. No art experience needed — our lead artists will guide you. All paint and brushes provided. Come express yourself while making a school more vibrant for its students!',
    ngo: ngos[4],
    banner: '',
    tags: ['On-site', 'Weekend', 'Beginner'],
    hoursRequired: 5,
    date: '2026-05-24',
    location: 'Secunderabad, Hyderabad',
    spotsLeft: 18,
    totalSpots: 40,
    category: 'Arts',
  },
  {
    id: 'opp-6',
    title: 'Water Purifier Installation',
    description: 'Help install water purifiers in rural village schools.',
    fullDescription:
      'CleanWater Project is on a mission to install water purifiers in 100 village schools across Maharashtra. Volunteer with us to travel to rural areas, help with installation, and educate students about water hygiene. Transportation and lunch provided. A full-day commitment with huge community impact.',
    ngo: ngos[5],
    banner: '',
    tags: ['On-site', 'Weekend'],
    hoursRequired: 10,
    date: '2026-06-07',
    location: 'Nashik, Maharashtra',
    spotsLeft: 5,
    totalSpots: 15,
    category: 'Community',
  },
  {
    id: 'opp-7',
    title: 'Digital Literacy Workshop',
    description: 'Teach senior citizens how to use smartphones and the internet safely.',
    fullDescription:
      'Green Earth Foundation is partnering with local community centers to run digital literacy workshops for senior citizens. Volunteers will teach basics like making video calls, using UPI payments, identifying scams, and using WhatsApp safely. Patience and a friendly attitude are the only requirements!',
    ngo: ngos[0],
    banner: '',
    tags: ['On-site', 'After School', 'Beginner'],
    hoursRequired: 3,
    date: '2026-05-15',
    location: 'Koramangala, Bangalore',
    spotsLeft: 10,
    totalSpots: 20,
    category: 'Education',
  },
  {
    id: 'opp-8',
    title: 'Story Reading for Kids',
    description: 'Read stories to children at an orphanage every Saturday.',
    fullDescription:
      'Teach For Tomorrow runs a weekly storytelling session at a local orphanage. Volunteers read aloud from curated storybooks, do fun activities, and spend quality time with children. A beautiful way to bring joy and develop kids\' love for reading. Books and materials provided.',
    ngo: ngos[1],
    banner: '',
    tags: ['On-site', 'Weekend', 'Beginner'],
    hoursRequired: 2,
    date: '2026-05-03',
    location: 'Andheri, Mumbai',
    spotsLeft: 7,
    totalSpots: 12,
    category: 'Education',
  },
];

export const myActivities: Activity[] = [
  {
    id: 'act-1',
    opportunity: opportunities[0],
    status: 'completed',
    appliedAt: '2026-03-01',
    hours: 6,
  },
  {
    id: 'act-2',
    opportunity: opportunities[1],
    status: 'approved',
    appliedAt: '2026-04-05',
    hours: 4,
  },
  {
    id: 'act-3',
    opportunity: opportunities[2],
    status: 'applied',
    appliedAt: '2026-04-18',
    hours: 0,
  },
  {
    id: 'act-4',
    opportunity: opportunities[4],
    status: 'completed',
    appliedAt: '2026-02-10',
    hours: 5,
  },
  {
    id: 'act-5',
    opportunity: opportunities[3],
    status: 'rejected',
    appliedAt: '2026-03-20',
    hours: 0,
  },
  {
    id: 'act-6',
    opportunity: opportunities[7],
    status: 'completed',
    appliedAt: '2026-01-15',
    hours: 2,
  },
];

/* ==================== SCHOOL ADMIN DATA ==================== */

export const currentSchool: School = schools[0];

export const schoolStudents: SchoolStudent[] = [
  { id: 'ss-1', name: 'Arjun Sharma', avatar: '👤', grade: 'Grade 11', totalHours: 48, activitiesCount: 6, status: 'active' },
  { id: 'ss-2', name: 'Priya Patel', avatar: '👩', grade: 'Grade 12', totalHours: 72, activitiesCount: 9, status: 'active' },
  { id: 'ss-3', name: 'Rahul Gupta', avatar: '👦', grade: 'Grade 10', totalHours: 15, activitiesCount: 3, status: 'active' },
  { id: 'ss-4', name: 'Ananya Singh', avatar: '👧', grade: 'Grade 11', totalHours: 35, activitiesCount: 5, status: 'active' },
  { id: 'ss-5', name: 'Vikram Reddy', avatar: '👤', grade: 'Grade 12', totalHours: 60, activitiesCount: 8, status: 'active' },
  { id: 'ss-6', name: 'Meera Joshi', avatar: '👩', grade: 'Grade 9', totalHours: 8, activitiesCount: 2, status: 'active' },
  { id: 'ss-7', name: 'Karthik Nair', avatar: '👦', grade: 'Grade 10', totalHours: 22, activitiesCount: 4, status: 'inactive' },
  { id: 'ss-8', name: 'Shreya Das', avatar: '👧', grade: 'Grade 11', totalHours: 41, activitiesCount: 6, status: 'active' },
];

export const ngoPartnerships: NgoPartnership[] = [
  { id: 'np-1', ngo: ngos[0], status: 'active', since: '2024-08-15', studentsPlaced: 18, totalHours: 156 },
  { id: 'np-2', ngo: ngos[1], status: 'active', since: '2025-01-10', studentsPlaced: 24, totalHours: 210 },
  { id: 'np-3', ngo: ngos[2], status: 'active', since: '2025-06-01', studentsPlaced: 12, totalHours: 96 },
  { id: 'np-4', ngo: ngos[4], status: 'pending', since: '2026-04-01', studentsPlaced: 0, totalHours: 0 },
  { id: 'np-5', ngo: ngos[5], status: 'expired', since: '2024-01-15', studentsPlaced: 8, totalHours: 64 },
];

/* ==================== NGO ADMIN DATA ==================== */

export const currentNgo: NGO = ngos[0];

export const volunteerApplications: VolunteerApplication[] = [
  { id: 'va-1', student: { id: 'ss-1', name: 'Arjun Sharma', avatar: '👤', school: 'Delhi Public School' }, opportunity: opportunities[0], appliedAt: '2026-04-18', status: 'applied', hoursLogged: 0, note: 'Excited to plant trees!' },
  { id: 'va-2', student: { id: 'ss-2', name: 'Priya Patel', avatar: '👩', school: 'Delhi Public School' }, opportunity: opportunities[0], appliedAt: '2026-04-17', status: 'approved', hoursLogged: 0, note: 'Has prior experience with environmental projects.' },
  { id: 'va-3', student: { id: 'ss-3', name: 'Rahul Gupta', avatar: '👦', school: 'Delhi Public School' }, opportunity: opportunities[6], appliedAt: '2026-04-15', status: 'applied', hoursLogged: 0, note: 'Good with tech, wants to help seniors.' },
  { id: 'va-4', student: { id: 'ss-4', name: 'Ananya Singh', avatar: '👧', school: 'Delhi Public School' }, opportunity: opportunities[0], appliedAt: '2026-04-10', status: 'completed', hoursLogged: 6, note: 'Completed full 6 hours. Great work!' },
  { id: 'va-5', student: { id: 'ss-5', name: 'Vikram Reddy', avatar: '👤', school: 'Delhi Public School' }, opportunity: opportunities[6], appliedAt: '2026-04-08', status: 'approved', hoursLogged: 0, note: 'Approved for digital literacy workshop.' },
  { id: 'va-6', student: { id: 'ss-6', name: 'Meera Joshi', avatar: '👩', school: 'Delhi Public School' }, opportunity: opportunities[0], appliedAt: '2026-04-05', status: 'rejected', hoursLogged: 0, note: 'Underage for this event. Redirected to other programs.' },
  { id: 'va-7', student: { id: 'ss-8', name: 'Shreya Das', avatar: '👧', school: 'Delhi Public School' }, opportunity: opportunities[6], appliedAt: '2026-04-12', status: 'completed', hoursLogged: 3, note: 'Excellent session. Seniors loved her patience.' },
];
