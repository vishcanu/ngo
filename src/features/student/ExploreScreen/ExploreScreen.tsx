import { Header } from '../../../components/layout/Header/Header';
import styles from './ExploreScreen.module.css';

export function ExploreScreen() {
  return (
    <div className={styles.page}>
      <Header title="Explore" showActions={false} />
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>🧭</div>
        <div className={styles.emptyTitle}>Coming Soon</div>
        <div className={styles.emptyDesc}>
          Discover NGOs, schools, and causes near you. This feature is under development.
        </div>
      </div>
    </div>
  );
}
