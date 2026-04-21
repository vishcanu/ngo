import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, MapPin, Users } from 'lucide-react';
import { Header } from '../../../components/layout/Header/Header';
import { Card, CardBody, CardFooter } from '../../../components/ui/Card/Card';
import { Avatar } from '../../../components/ui/Avatar/Avatar';
import { TagBadge } from '../../../components/ui/Badge/Badge';
import { Button } from '../../../components/ui/Button/Button';
import { opportunities, currentStudent, myActivities } from '../../../utils/mockData';
import type { Category } from '../../../types';
import styles from './HomeScreen.module.css';

const categories: ('All' | Category)[] = [
  'All',
  'Education',
  'Environment',
  'Health',
  'Community',
  'Animals',
  'Arts',
];

export function HomeScreen() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<'All' | Category>('All');

  const filtered =
    activeFilter === 'All'
      ? opportunities
      : opportunities.filter((o) => o.category === activeFilter);

  const completedHours = myActivities
    .filter((a) => a.status === 'completed')
    .reduce((sum, a) => sum + a.hours, 0);

  const activeCount = myActivities.filter(
    (a) => a.status === 'applied' || a.status === 'approved'
  ).length;

  return (
    <div className={styles.page}>
      <Header title="VolunteerHub" />

      {/* Welcome */}
      <div className={styles.welcome}>
        <div className={styles.greeting}>Welcome back,</div>
        <div className={styles.name}>{currentStudent.name} 👋</div>
      </div>

      {/* Quick Stats */}
      <div className={styles.stats}>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{completedHours}</span>
          <span className={styles.statLabel}>Hours Done</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{activeCount}</span>
          <span className={styles.statLabel}>Active</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statValue}>{currentStudent.badges.length}</span>
          <span className={styles.statLabel}>Badges</span>
        </div>
      </div>

      {/* Category Filters */}
      <div className={styles.filters}>
        {categories.map((cat) => (
          <button
            key={cat}
            className={
              activeFilter === cat ? styles.filterPillActive : styles.filterPill
            }
            onClick={() => setActiveFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Feed */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTitle}>Opportunities</span>
          <button className={styles.seeAll}>See all</button>
        </div>

        <div className={styles.feed}>
          {filtered.map((opp) => (
            <Card
              key={opp.id}
              className={styles.oppCard}
              onClick={() => navigate(`/student/opportunity/${opp.id}`)}
            >
              <CardBody>
                <div className={styles.oppTop}>
                  <Avatar emoji={opp.ngo.logo} size="md" />
                  <div className={styles.oppInfo}>
                    <div className={styles.oppNgo}>{opp.ngo.name}</div>
                    <div className={styles.oppTitle}>{opp.title}</div>
                  </div>
                </div>

                <div className={styles.oppDesc}>{opp.description}</div>

                <div className={styles.oppTags}>
                  {opp.tags.map((tag) => (
                    <TagBadge key={tag} tag={tag} />
                  ))}
                </div>
              </CardBody>

              <CardFooter>
                <div className={styles.oppMeta}>
                  <span className={styles.metaItem}>
                    <Clock size={13} /> {opp.hoursRequired}h
                  </span>
                  <span className={styles.metaItem}>
                    <MapPin size={13} /> {opp.location.split(',')[0]}
                  </span>
                  <span className={styles.metaItem}>
                    <Users size={13} /> {opp.spotsLeft} spots
                  </span>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  className={styles.applyBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/student/opportunity/${opp.id}`);
                  }}
                >
                  Apply
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
