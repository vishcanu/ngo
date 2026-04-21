import { Users, Clock, HandHeart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../../../components/layout/Header/Header';
import { currentSchool, schoolStudents, ngoPartnerships } from '../../../utils/mockData';
import styles from './Dashboard.module.css';

export default function SchoolDashboard() {
  const navigate = useNavigate();
  const totalHours = schoolStudents.reduce((sum, s) => sum + s.totalHours, 0);
  const activeNgos = ngoPartnerships.filter(p => p.status === 'active').length;

  const recentStudents = schoolStudents.slice(0, 4);

  return (
    <div className={styles.page}>
      <Header title="School Admin" />

      <div className={styles.welcome}>
        <span className={styles.greeting}>Dashboard</span>
        <h1 className={styles.name}>{currentSchool.name}</h1>
      </div>

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{schoolStudents.length}</span>
          <span className={styles.statLabel}>Students</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{totalHours}</span>
          <span className={styles.statLabel}>Total Hours</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{activeNgos}</span>
          <span className={styles.statLabel}>Active NGOs</span>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Recent Students</h2>
          <button className={styles.viewAll} onClick={() => navigate('/school/students')}>
            View all
          </button>
        </div>
        {recentStudents.map(student => (
          <div key={student.id} className={styles.activityItem}>
            <div className={styles.activityAvatar}>{student.avatar}</div>
            <div className={styles.activityText}>
              <div className={styles.activityTitle}>{student.name}</div>
              <div className={styles.activitySub}>Grade {student.grade} · {student.totalHours}h logged</div>
            </div>
            <span className={student.status === 'active' ? styles.active : styles.completed}>
              {student.status}
            </span>
          </div>
        ))}
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>NGO Partners</h2>
          <button className={styles.viewAll} onClick={() => navigate('/school/partners')}>
            View all
          </button>
        </div>
        {ngoPartnerships.slice(0, 3).map(partner => (
          <div key={partner.id} className={styles.activityItem}>
            <div className={styles.activityAvatar}>{partner.ngo.logo}</div>
            <div className={styles.activityText}>
              <div className={styles.activityTitle}>{partner.ngo.name}</div>
              <div className={styles.activitySub}>{partner.studentsPlaced} students · Since {partner.since}</div>
            </div>
            <span className={partner.status === 'active' ? styles.active : partner.status === 'pending' ? styles.pending : styles.completed}>
              {partner.status}
            </span>
          </div>
        ))}
      </div>

      <div className={styles.spacer} />
    </div>
  );
}
