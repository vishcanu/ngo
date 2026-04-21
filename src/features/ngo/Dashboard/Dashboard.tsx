import { useNavigate } from 'react-router-dom';
import { Header } from '../../../components/layout/Header/Header';
import { currentNgo, volunteerApplications, opportunities } from '../../../utils/mockData';
import styles from './Dashboard.module.css';

const badgeClass = (status: string) => {
  switch (status) {
    case 'pending': return styles.badgePending;
    case 'approved': return styles.badgeApproved;
    case 'completed': return styles.badgeCompleted;
    case 'rejected': return styles.badgeRejected;
    default: return styles.badge;
  }
};

export default function NgoDashboard() {
  const navigate = useNavigate();
  const pendingCount = volunteerApplications.filter(a => a.status === 'applied').length;
  const approvedCount = volunteerApplications.filter(a => a.status === 'approved').length;
  const completedCount = volunteerApplications.filter(a => a.status === 'completed').length;

  return (
    <div className={styles.page}>
      <Header title="NGO Admin" />

      <div className={styles.welcome}>
        <span className={styles.greeting}>Dashboard</span>
        <h1 className={styles.name}>{currentNgo.name}</h1>
      </div>

      <div className={styles.stats}>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{pendingCount}</span>
          <span className={styles.statLabel}>Pending</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{approvedCount}</span>
          <span className={styles.statLabel}>Approved</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{completedCount}</span>
          <span className={styles.statLabel}>Completed</span>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Recent Applications</h2>
          <button className={styles.viewAll} onClick={() => navigate('/ngo/applications')}>
            View all
          </button>
        </div>
        {volunteerApplications.slice(0, 4).map(app => (
          <div key={app.id} className={styles.appItem}>
            <div className={styles.appAvatar}>{app.student.avatar}</div>
            <div className={styles.appText}>
              <div className={styles.appName}>{app.student.name}</div>
              <div className={styles.appSub}>{app.opportunity.title}</div>
            </div>
            <span className={badgeClass(app.status)}>{app.status === 'applied' ? 'pending' : app.status}</span>
          </div>
        ))}
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Opportunities</h2>
          <button className={styles.viewAll} onClick={() => navigate('/ngo/opportunities')}>
            View all
          </button>
        </div>
        {opportunities.slice(0, 3).map(opp => (
          <div key={opp.id} className={styles.appItem}>
            <div className={styles.appAvatar}>📋</div>
            <div className={styles.appText}>
              <div className={styles.appName}>{opp.title}</div>
              <div className={styles.appSub}>{opp.spotsLeft} spots left · {opp.hoursRequired}h</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.spacer} />
    </div>
  );
}
