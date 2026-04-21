import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { Header } from '../../../components/layout/Header/Header';
import { Avatar } from '../../../components/ui/Avatar/Avatar';
import { StatusBadge } from '../../../components/ui/Badge/Badge';
import { myActivities } from '../../../utils/mockData';
import type { ActivityStatus } from '../../../types';
import styles from './ActivityScreen.module.css';

const tabFilters: { key: 'all' | ActivityStatus; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'applied', label: 'Applied' },
  { key: 'approved', label: 'Approved' },
  { key: 'completed', label: 'Completed' },
  { key: 'rejected', label: 'Rejected' },
];

export function ActivityScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'all' | ActivityStatus>('all');

  const filtered =
    activeTab === 'all'
      ? myActivities
      : myActivities.filter((a) => a.status === activeTab);

  const totalHours = myActivities
    .filter((a) => a.status === 'completed')
    .reduce((sum, a) => sum + a.hours, 0);

  const counts = {
    applied: myActivities.filter((a) => a.status === 'applied').length,
    approved: myActivities.filter((a) => a.status === 'approved').length,
    completed: myActivities.filter((a) => a.status === 'completed').length,
  };

  return (
    <div className={styles.page}>
      <Header title="My Activity" showActions={false} />

      {/* Summary */}
      <div className={styles.summary}>
        <div className={styles.summaryTitle}>Your Impact</div>
        <div className={styles.summaryStats}>
          <div className={styles.summaryStatItem}>
            <div className={styles.summaryValue}>{totalHours}</div>
            <div className={styles.summaryLabel}>Hours</div>
          </div>
          <div className={styles.summaryStatItem}>
            <div className={styles.summaryValue}>{counts.completed}</div>
            <div className={styles.summaryLabel}>Completed</div>
          </div>
          <div className={styles.summaryStatItem}>
            <div className={styles.summaryValue}>{counts.approved}</div>
            <div className={styles.summaryLabel}>Approved</div>
          </div>
          <div className={styles.summaryStatItem}>
            <div className={styles.summaryValue}>{counts.applied}</div>
            <div className={styles.summaryLabel}>Applied</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabs}>
        {tabFilters.map((tab) => (
          <button
            key={tab.key}
            className={activeTab === tab.key ? styles.tabActive : styles.tab}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>📋</div>
          <div className={styles.emptyTitle}>No activities yet</div>
          <div className={styles.emptyDesc}>
            Apply to opportunities and they will show up here.
          </div>
        </div>
      ) : (
        <div className={styles.list}>
          {filtered.map((act) => (
            <div
              key={act.id}
              className={styles.actCard}
              onClick={() => navigate(`/student/opportunity/${act.opportunity.id}`)}
            >
              <Avatar emoji={act.opportunity.ngo.logo} size="md" />
              <div className={styles.actInfo}>
                <div className={styles.actTitle}>{act.opportunity.title}</div>
                <div className={styles.actNgo}>{act.opportunity.ngo.name}</div>
                <div className={styles.actMeta}>
                  <span className={styles.actHours}>
                    <Clock size={12} /> {act.opportunity.hoursRequired}h
                  </span>
                </div>
              </div>
              <div className={styles.actRight}>
                <StatusBadge status={act.status} />
                <span className={styles.actDate}>
                  {new Date(act.appliedAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
