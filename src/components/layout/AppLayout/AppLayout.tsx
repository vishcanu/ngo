import { Outlet } from 'react-router-dom';
import { BottomNav, type NavTab } from '../BottomNav/BottomNav';
import styles from './AppLayout.module.css';

interface AppLayoutProps {
  tabs: NavTab[];
}

export function AppLayout({ tabs }: AppLayoutProps) {
  return (
    <div className={styles.layout}>
      <div className={styles.content}>
        <Outlet />
      </div>
      <BottomNav tabs={tabs} />
    </div>
  );
}
