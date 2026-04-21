import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Header } from '../../../components/layout/Header/Header';
import { Modal, modalStyles } from '../../../components/ui/Modal/Modal';
import { ngoPartnerships as initialPartners, ngos } from '../../../utils/mockData';
import type { NgoPartnership } from '../../../types';
import styles from './Partners.module.css';

const badgeStyle = (status: string) => {
  if (status === 'active') return styles.badgeActive;
  if (status === 'pending') return styles.badgePending;
  return styles.badgeExpired;
};

const emptyForm = { name: '', location: '', description: '' };

export default function Partners() {
  const [partners, setPartners] = useState<NgoPartnership[]>(initialPartners);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const activeCount = partners.filter(p => p.status === 'active').length;
  const pendingCount = partners.filter(p => p.status === 'pending').length;

  const handleAdd = () => {
    if (!form.name.trim()) return;
    const newPartner: NgoPartnership = {
      id: `np-${Date.now()}`,
      ngo: {
        id: `ngo-${Date.now()}`,
        name: form.name,
        logo: '🏢',
        description: form.description,
        location: form.location,
        website: '',
      },
      status: 'pending',
      since: new Date().toISOString().split('T')[0],
      studentsPlaced: 0,
      totalHours: 0,
    };
    setPartners(prev => [newPartner, ...prev]);
    setForm(emptyForm);
    setShowForm(false);
  };

  return (
    <div className={styles.page}>
      <Header title="NGO Partners" />

      <div className={styles.topBar}>
        <div className={styles.stats}>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{partners.length}</span>
            <span className={styles.statLabel}>Total</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{activeCount}</span>
            <span className={styles.statLabel}>Active</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statValue}>{pendingCount}</span>
            <span className={styles.statLabel}>Pending</span>
          </div>
        </div>
        <button className={styles.addBtn} onClick={() => setShowForm(true)}>
          <Plus size={14} />
          Add NGO
        </button>
      </div>

      <div className={styles.list}>
        {partners.map(partner => (
          <div key={partner.id} className={styles.partnerCard}>
            <div className={styles.logo}>{partner.ngo.logo}</div>
            <div className={styles.info}>
              <div className={styles.partnerName}>{partner.ngo.name}</div>
              <div className={styles.meta}>
                {partner.studentsPlaced} students · Since {partner.since}
              </div>
            </div>
            <span className={badgeStyle(partner.status)}>{partner.status}</span>
          </div>
        ))}
      </div>

      <div className={styles.spacer} />

      <Modal title="Add NGO Partner" open={showForm} onClose={() => setShowForm(false)}>
        <div className={modalStyles.form}>
          <input
            className={modalStyles.input}
            placeholder="NGO name"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          />
          <input
            className={modalStyles.input}
            placeholder="Location"
            value={form.location}
            onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
          />
          <input
            className={modalStyles.input}
            placeholder="Brief description"
            value={form.description}
            onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
          />
          <button className={modalStyles.submitBtn} onClick={handleAdd}>
            Add Partner
          </button>
        </div>
      </Modal>
    </div>
  );
}
