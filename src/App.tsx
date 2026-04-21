import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Home, Activity, Compass, User, LayoutDashboard, Users, HandHeart, ClipboardList, Briefcase } from 'lucide-react';
import { AppLayout } from './components/layout/AppLayout/AppLayout';
import type { NavTab } from './components/layout/BottomNav/BottomNav';
import RoleSelect from './features/RoleSelect/RoleSelect';
import { HomeScreen } from './features/student/HomeScreen/HomeScreen';
import { OpportunityDetails } from './features/student/OpportunityDetails/OpportunityDetails';
import { ActivityScreen } from './features/student/ActivityScreen/ActivityScreen';
import { ExploreScreen } from './features/student/ExploreScreen/ExploreScreen';
import { ProfileScreen } from './features/student/ProfileScreen/ProfileScreen';
import SchoolDashboard from './features/school/Dashboard/Dashboard';
import Students from './features/school/Students/Students';
import Partners from './features/school/Partners/Partners';
import NgoDashboard from './features/ngo/Dashboard/Dashboard';
import Applications from './features/ngo/Applications/Applications';
import NgoOpportunities from './features/ngo/Opportunities/Opportunities';
import SchoolProfile from './features/school/Profile/Profile';
import NgoProfile from './features/ngo/Profile/Profile';

const studentTabs: NavTab[] = [
  { path: '/student', label: 'Home', icon: Home },
  { path: '/student/activity', label: 'Activity', icon: Activity },
  { path: '/student/explore', label: 'Explore', icon: Compass },
  { path: '/student/profile', label: 'Profile', icon: User },
];

const schoolTabs: NavTab[] = [
  { path: '/school', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/school/students', label: 'Students', icon: Users },
  { path: '/school/partners', label: 'Partners', icon: HandHeart },
  { path: '/school/profile', label: 'Profile', icon: User },
];

const ngoTabs: NavTab[] = [
  { path: '/ngo', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/ngo/applications', label: 'Applications', icon: ClipboardList },
  { path: '/ngo/opportunities', label: 'Opportunities', icon: Briefcase },
  { path: '/ngo/profile', label: 'Profile', icon: User },
];

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Role selection */}
        <Route path="/" element={<RoleSelect />} />

        {/* Student routes */}
        <Route element={<AppLayout tabs={studentTabs} />}>
          <Route path="/student" element={<HomeScreen />} />
          <Route path="/student/activity" element={<ActivityScreen />} />
          <Route path="/student/explore" element={<ExploreScreen />} />
          <Route path="/student/profile" element={<ProfileScreen />} />
        </Route>
        <Route path="/student/opportunity/:id" element={<OpportunityDetails />} />

        {/* School admin routes */}
        <Route element={<AppLayout tabs={schoolTabs} />}>
          <Route path="/school" element={<SchoolDashboard />} />
          <Route path="/school/students" element={<Students />} />
          <Route path="/school/partners" element={<Partners />} />
          <Route path="/school/profile" element={<SchoolProfile />} />
        </Route>

        {/* NGO admin routes */}
        <Route element={<AppLayout tabs={ngoTabs} />}>
          <Route path="/ngo" element={<NgoDashboard />} />
          <Route path="/ngo/applications" element={<Applications />} />
          <Route path="/ngo/opportunities" element={<NgoOpportunities />} />
          <Route path="/ngo/profile" element={<NgoProfile />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
