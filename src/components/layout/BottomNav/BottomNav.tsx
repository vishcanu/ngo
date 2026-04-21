import type { LucideIcon } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './BottomNav.module.css';

export interface NavTab {
  path: string;
  label: string;
  icon: LucideIcon;
}

interface BottomNavProps {
  tabs: NavTab[];
}

export function BottomNav({ tabs }: BottomNavProps) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className={styles.bottomNav}>
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path;
        const Icon = tab.icon;
        return (
          <button
            key={tab.path}
            className={isActive ? styles.tabActive : styles.tab}
            onClick={() => navigate(tab.path)}
          >
            <span className={styles.tabIcon}>
              <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
            </span>
            <span className={styles.tabLabel}>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
