import type { ReactNode } from 'react';
import styles from './Badge.module.css';

type BadgeVariant = 'applied' | 'approved' | 'completed' | 'rejected' | 'tag' | 'remote' | 'onSite' | 'category';

interface BadgeProps {
  variant: BadgeVariant;
  children: ReactNode;
  className?: string;
}

export function Badge({ variant, children, className = '' }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: 'applied' | 'approved' | 'completed' | 'rejected' }) {
  const labels: Record<string, string> = {
    applied: 'Applied',
    approved: 'Approved',
    completed: 'Completed',
    rejected: 'Rejected',
  };
  return <Badge variant={status}>{labels[status]}</Badge>;
}

export function TagBadge({ tag }: { tag: string }) {
  const variant: BadgeVariant =
    tag === 'Remote' ? 'remote' : tag === 'On-site' ? 'onSite' : 'tag';
  return <Badge variant={variant}>{tag}</Badge>;
}
