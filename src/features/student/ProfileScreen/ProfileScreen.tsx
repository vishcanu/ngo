import { School, ChevronRight, Settings, HelpCircle, LogOut, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../../../components/layout/Header/Header';
import { currentStudent, myActivities } from '../../../utils/mockData';
import styles from './ProfileScreen.module.css';

export function ProfileScreen() {
  const navigate = useNavigate();
  const completedHours = myActivities
    .filter((a) => a.status === 'completed')
    .reduce((sum, a) => sum + a.hours, 0);

  const completedCount = myActivities.filter((a) => a.status === 'completed').length;

  return (
    <div className={styles.page}>
      {/* Header */}
      <Header title="Profile" showActions={false} />

      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.avatarWrap}>{currentStudent.avatar}</div>
        <div className={styles.profileName}>{currentStudent.name}</div>
        <div className={styles.profileSchool}>
          <School size={14} />
          {currentStudent.school.name}
        </div>
      </div>

      {/* Stats row */}
      <div className={styles.statsRow}>
        <div className={styles.statItem}>
          <div className={styles.statValue}>{completedHours}</div>
          <div className={styles.statLabel}>Hours</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statValue}>{completedCount}</div>
          <div className={styles.statLabel}>Completed</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statValue}>{currentStudent.badges.length}</div>
          <div className={styles.statLabel}>Badges</div>
        </div>
      </div>

      {/* Badges */}
      <div className={styles.section}>
        <div className={styles.sectionTitle}>Achievements</div>
        <div className={styles.badgesGrid}>
          {currentStudent.badges.map((badge) => (
            <div key={badge.id} className={styles.badgeCard}>
              <div className={styles.badgeIcon}>{badge.icon}</div>
              <div>
                <div className={styles.badgeTitle}>{badge.title}</div>
                <div className={styles.badgeDate}>
                  {new Date(badge.earnedAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Menu */}
      <div className={styles.section}>
        <div className={styles.sectionTitle}>Settings</div>
        <div className={styles.menu}>
          <button className={styles.menuItem}>
            <span className={styles.menuIcon}>
              <FileText size={18} />
            </span>
            <span className={styles.menuLabel}>My Certificates</span>
            <ChevronRight size={18} className={styles.menuArrow} />
          </button>
          <button className={styles.menuItem}>
            <span className={styles.menuIcon}>
              <Settings size={18} />
            </span>
            <span className={styles.menuLabel}>Preferences</span>
            <ChevronRight size={18} className={styles.menuArrow} />
          </button>
          <button className={styles.menuItem}>
            <span className={styles.menuIcon}>
              <HelpCircle size={18} />
            </span>
            <span className={styles.menuLabel}>Help & Support</span>
            <ChevronRight size={18} className={styles.menuArrow} />
          </button>
          <button className={styles.menuDanger} onClick={() => navigate('/')}>
            <span className={styles.menuIcon}>
              <LogOut size={18} />
            </span>
            <span className={styles.menuLabel}>Log Out</span>
            <ChevronRight size={18} className={styles.menuArrow} />
          </button>
        </div>
      </div>
    </div>
  );
}
