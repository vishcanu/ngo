import { ChevronRight, Settings, HelpCircle, LogOut, Users, MapPin, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../../../components/layout/Header/Header';
import { currentSchool, schoolStudents, ngoPartnerships } from '../../../utils/mockData';
import styles from './Profile.module.css';

export default function SchoolProfile() {
  const navigate = useNavigate();
  const totalHours = schoolStudents.reduce((sum, s) => sum + s.totalHours, 0);
  const activeNgos = ngoPartnerships.filter(p => p.status === 'active').length;

  return (
    <div className={styles.page}>
      <Header title="Profile" showActions={false} />

      <div className={styles.hero}>
        <div className={styles.avatarWrap}>🏫</div>
        <div className={styles.profileName}>{currentSchool.name}</div>
        <div className={styles.profileSub}>
          <MapPin size={14} />
          {currentSchool.location}
        </div>
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statItem}>
          <div className={styles.statValue}>{schoolStudents.length}</div>
          <div className={styles.statLabel}>Students</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statValue}>{totalHours}</div>
          <div className={styles.statLabel}>Hours</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statValue}>{activeNgos}</div>
          <div className={styles.statLabel}>NGOs</div>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>Settings</div>
        <div className={styles.menu}>
          <button className={styles.menuItem}>
            <span className={styles.menuIcon}><Shield size={18} /></span>
            <span className={styles.menuLabel}>School Details</span>
            <ChevronRight size={18} className={styles.menuArrow} />
          </button>
          <button className={styles.menuItem}>
            <span className={styles.menuIcon}><Users size={18} /></span>
            <span className={styles.menuLabel}>Manage Admins</span>
            <ChevronRight size={18} className={styles.menuArrow} />
          </button>
          <button className={styles.menuItem}>
            <span className={styles.menuIcon}><Settings size={18} /></span>
            <span className={styles.menuLabel}>Preferences</span>
            <ChevronRight size={18} className={styles.menuArrow} />
          </button>
          <button className={styles.menuItem}>
            <span className={styles.menuIcon}><HelpCircle size={18} /></span>
            <span className={styles.menuLabel}>Help & Support</span>
            <ChevronRight size={18} className={styles.menuArrow} />
          </button>
          <button className={styles.menuDanger} onClick={() => navigate('/')}>
            <span className={styles.menuIcon}><LogOut size={18} /></span>
            <span className={styles.menuLabel}>Log Out</span>
            <ChevronRight size={18} className={styles.menuArrow} />
          </button>
        </div>
      </div>
    </div>
  );
}
