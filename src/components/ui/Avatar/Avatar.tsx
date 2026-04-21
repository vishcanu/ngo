import styles from './Avatar.module.css';

type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  emoji: string;
  size?: AvatarSize;
  className?: string;
}

export function Avatar({ emoji, size = 'md', className = '' }: AvatarProps) {
  return (
    <div className={`${styles.avatar} ${styles[size]} ${styles.colored} ${className}`}>
      {emoji}
    </div>
  );
}
