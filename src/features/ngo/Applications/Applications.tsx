import { useState, useMemo } from 'react';
import { Check, X, Award } from 'lucide-react';
import { Header } from '../../../components/layout/Header/Header';
import { volunteerApplications } from '../../../utils/mockData';
import type { VolunteerApplication } from '../../../types';
import styles from './Applications.module.css';

const tabs = ['All', 'Pending', 'Approved', 'Completed', 'Rejected'];

const badgeClass = (status: string) => {
  switch (status) {
    case 'pending': return styles.badgePending;
    case 'approved': return styles.badgeApproved;
    case 'completed': return styles.badgeCompleted;
    case 'rejected': return styles.badgeRejected;
    default: return styles.badge;
  }
};

export default function Applications() {
  const [filter, setFilter] = useState('All');
  const [apps, setApps] = useState<VolunteerApplication[]>(volunteerApplications);

  const filtered = useMemo(() => {
    if (filter === 'All') return apps;
    const status = filter === 'Pending' ? 'applied' : filter.toLowerCase();
    return apps.filter(a => a.status === status);
  }, [apps, filter]);

  const updateStatus = (id: string, status: VolunteerApplication['status']) => {
    setApps(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  return (
    <div className={styles.page}>
      <Header title="Applications" />

      <div className={styles.filters}>
        {tabs.map(t => (
          <button
            key={t}
            className={filter === t ? styles.filterBtnActive : styles.filterBtn}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className={styles.summary}>{filtered.length} applications</div>

      <div className={styles.list}>
        {filtered.map(app => (
          <div key={app.id} className={styles.card}>
            <div className={styles.cardTop}>
              <div className={styles.avatar}>{app.student.avatar}</div>
              <div className={styles.info}>
                <div className={styles.studentName}>{app.student.name}</div>
                <div className={styles.oppTitle}>{app.opportunity.title}</div>
                <div className={styles.dateMeta}>Applied {app.appliedAt} · {app.opportunity.hoursRequired}h requested</div>
              </div>
              <span className={badgeClass(app.status)}>{app.status === 'applied' ? 'pending' : app.status}</span>
            </div>

            {app.status === 'applied' && (
              <div className={styles.actions}>
                <button className={styles.approveBtn} onClick={() => updateStatus(app.id, 'approved')}>
                  <Check size={14} />
                  Approve
                </button>
                <button className={styles.rejectBtn} onClick={() => updateStatus(app.id, 'rejected')}>
                  <X size={14} />
                  Reject
                </button>
              </div>
            )}

            {app.status === 'approved' && (
              <div className={styles.actions}>
                <button className={styles.completeBtn} onClick={() => updateStatus(app.id, 'completed')}>
                  <Award size={14} />
                  Mark Completed
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className={styles.spacer} />
    </div>
  );
}
