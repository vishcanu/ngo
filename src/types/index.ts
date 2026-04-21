export interface NGO {
  id: string;
  name: string;
  logo: string;
  description: string;
  location: string;
  website: string;
}

export interface School {
  id: string;
  name: string;
  logo: string;
  location: string;
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  school: School;
  totalHours: number;
  badges: Badge[];
}

export interface Badge {
  id: string;
  title: string;
  icon: string;
  earnedAt: string;
}

export interface Opportunity {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  ngo: NGO;
  banner: string;
  tags: Tag[];
  hoursRequired: number;
  date: string;
  location: string;
  spotsLeft: number;
  totalSpots: number;
  category: Category;
}

export type Tag = 'Remote' | 'On-site' | 'Hybrid' | 'Beginner' | 'Weekend' | 'After School';

export type Category = 'Education' | 'Environment' | 'Health' | 'Community' | 'Animals' | 'Arts';

export type ActivityStatus = 'applied' | 'approved' | 'completed' | 'rejected';

export interface Activity {
  id: string;
  opportunity: Opportunity;
  status: ActivityStatus;
  appliedAt: string;
  hours: number;
}

export type UserRole = 'student' | 'school' | 'ngo';

/* School Admin types */
export interface SchoolStudent {
  id: string;
  name: string;
  avatar: string;
  grade: string;
  totalHours: number;
  activitiesCount: number;
  status: 'active' | 'inactive';
}

export interface NgoPartnership {
  id: string;
  ngo: NGO;
  status: 'active' | 'pending' | 'expired';
  since: string;
  studentsPlaced: number;
  totalHours: number;
}

/* NGO Admin types */
export interface VolunteerApplication {
  id: string;
  student: { id: string; name: string; avatar: string; school: string };
  opportunity: Opportunity;
  appliedAt: string;
  status: ActivityStatus;
  hoursLogged: number;
  note: string;
}
