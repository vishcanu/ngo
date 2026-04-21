import { useNavigate } from 'react-router-dom';
import { ChevronRight, GraduationCap, School, Heart } from 'lucide-react';
import type { UserRole } from '../../types';
import styles from './RoleSelect.module.css';

const roles: { role: UserRole; icon: React.ReactNode; name: string; desc: string; style: string }[] = [
  {
    role: 'student',
    icon: <GraduationCap size={26} color="#059669" />,
    name: 'Student',
    desc: 'Find volunteer opportunities & track hours',
    style: styles.studentIcon,
  },
  {
    role: 'school',
    icon: <School size={26} color="#d97706" />,
    name: 'School Admin',
    desc: 'Manage students, NGO partners & progress',
    style: styles.schoolIcon,
  },
  {
    role: 'ngo',
    icon: <Heart size={26} color="#0891b2" />,
    name: 'NGO Admin',
    desc: 'Post opportunities & approve volunteers',
    style: styles.ngoIcon,
  },
];

export default function RoleSelect() {
  const navigate = useNavigate();

  const handleSelect = (role: UserRole) => {
    navigate(`/${role}`);
  };

  return (
    <div className={styles.page}>
      <div className={styles.logo}>🤝</div>
      <h1 className={styles.appName}>VolunteerHub</h1>
      <p className={styles.tagline}>Connecting students, schools &amp; NGOs<br />to create social impact</p>

      <span className={styles.label}>Continue as</span>
      <div className={styles.roles}>
        {roles.map(({ role, icon, name, desc, style }) => (
          <button
            key={role}
            className={styles.roleCard}
            onClick={() => handleSelect(role)}
          >
            <div className={style}>{icon}</div>
            <div className={styles.roleInfo}>
              <div className={styles.roleName}>{name}</div>
              <div className={styles.roleDesc}>{desc}</div>
            </div>
            <ChevronRight size={20} className={styles.roleArrow} />
          </button>
        ))}
      </div>

      <p className={styles.footer}>MVP • Built with purpose</p>
    </div>
  );
}
