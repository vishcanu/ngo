import { Bell, Search, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import styles from './Header.module.css';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  showActions?: boolean;
}

export function Header({ title, showBack = false, showActions = true }: HeaderProps) {
  const navigate = useNavigate();

  if (showBack) {
    return (
      <header className={styles.backHeader}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          <ChevronLeft size={20} />
        </button>
        <span className={styles.title}>{title}</span>
      </header>
    );
  }

  return (
    <>
      <header className={styles.header}>
        <span className={styles.title}>{title}</span>
        {showActions && (
          <div className={styles.actions}>
            <button className={styles.iconBtn}>
              <Search size={18} />
            </button>
            <button className={styles.iconBtn}>
              <Bell size={18} />
            </button>
          </div>
        )}
      </header>
      <div className={styles.headerSpacer} />
    </>
  );
}
