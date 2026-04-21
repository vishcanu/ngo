import { ChevronRight, Settings, HelpCircle, LogOut, MapPin, FileText, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../../../components/layout/Header/Header';
import { currentNgo, volunteerApplications, opportunities } from '../../../utils/mockData';
import styles from './Profile.module.css';

export default function NgoProfile() {
  const navigate = useNavigate();
  const approvedCount = volunteerApplications.filter(a => a.status === 'approved' || a.status === 'completed').length;

  return (
    <div className={styles.page}>
      <Header title="Profile" showActions={false} />

      <div className={styles.hero}>
        <div className={styles.avatarWrap}>💚</div>
        <div className={styles.profileName}>{currentNgo.name}</div>
        <div className={styles.profileSub}>
          <MapPin size={14} />
          {currentNgo.location}
        </div>
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statItem}>
          <div className={styles.statValue}>{opportunities.length}</div>
          <div className={styles.statLabel}>Programs</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statValue}>{approvedCount}</div>
          <div className={styles.statLabel}>Volunteers</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statValue}>{volunteerApplications.length}</div>
          <div className={styles.statLabel}>Applications</div>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>Settings</div>
        <div className={styles.menu}>
          <button className={styles.menuItem}>
            <span className={styles.menuIcon}><Globe size={18} /></span>
            <span className={styles.menuLabel}>Organization Details</span>
            <ChevronRight size={18} className={styles.menuArrow} />
          </button>
          <button className={styles.menuItem}>
            <span className={styles.menuIcon}><FileText size={18} /></span>
            <span className={styles.menuLabel}>Reports & Analytics</span>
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
