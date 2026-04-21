import { useState } from 'react';
import { Plus, MapPin, Clock, Users } from 'lucide-react';
import { Header } from '../../../components/layout/Header/Header';
import { Modal, modalStyles } from '../../../components/ui/Modal/Modal';
import { opportunities as initialOpps, ngos } from '../../../utils/mockData';
import type { Opportunity, Category } from '../../../types';
import styles from './Opportunities.module.css';

const categories: Category[] = ['Education', 'Environment', 'Health', 'Community', 'Animals', 'Arts'];

const emptyForm = { title: '', description: '', location: '', hoursRequired: '', totalSpots: '', category: 'Education' as Category };

export default function NgoOpportunities() {
  const [opps, setOpps] = useState<Opportunity[]>(initialOpps);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const handleAdd = () => {
    if (!form.title.trim() || !form.location.trim()) return;
    const newOpp: Opportunity = {
      id: `opp-${Date.now()}`,
      title: form.title,
      description: form.description,
      fullDescription: form.description,
      ngo: ngos[0],
      banner: '',
      tags: ['On-site', 'Beginner'],
      hoursRequired: Number(form.hoursRequired) || 4,
      date: new Date().toISOString().split('T')[0],
      location: form.location,
      spotsLeft: Number(form.totalSpots) || 20,
      totalSpots: Number(form.totalSpots) || 20,
      category: form.category,
    };
    setOpps(prev => [newOpp, ...prev]);
    setForm(emptyForm);
    setShowForm(false);
  };

  return (
    <div className={styles.page}>
      <Header title="Opportunities" />

      <div className={styles.topBar}>
        <span className={styles.count}>{opps.length} opportunities</span>
        <button className={styles.addBtn} onClick={() => setShowForm(true)}>
          <Plus size={14} />
          New
        </button>
      </div>

      <div className={styles.list}>
        {opps.map(opp => {
          const filled = opp.totalSpots - opp.spotsLeft;
          const pct = Math.round((filled / opp.totalSpots) * 100);
          return (
            <div key={opp.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.icon}>📋</div>
                <div className={styles.cardInfo}>
                  <div className={styles.title}>{opp.title}</div>
                  <div className={styles.category}>{opp.category}</div>
                </div>
              </div>

              <div className={styles.details}>
                <div className={styles.detail}>
                  <MapPin size={13} />
                  <span className={styles.detailVal}>{opp.location}</span>
                </div>
                <div className={styles.detail}>
                  <Clock size={13} />
                  <span className={styles.detailVal}>{opp.hoursRequired}h</span>
                </div>
                <div className={styles.detail}>
                  <Users size={13} />
                  <span className={styles.detailVal}>{filled}/{opp.totalSpots} filled</span>
                </div>
              </div>

              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.spacer} />

      <Modal title="New Opportunity" open={showForm} onClose={() => setShowForm(false)}>
        <div className={modalStyles.form}>
          <input
            className={modalStyles.input}
            placeholder="Title"
            value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
          />
          <input
            className={modalStyles.input}
            placeholder="Description"
            value={form.description}
            onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
          />
          <input
            className={modalStyles.input}
            placeholder="Location"
            value={form.location}
            onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
          />
          <div className={modalStyles.row}>
            <input
              className={modalStyles.input}
              placeholder="Hours"
              type="number"
              value={form.hoursRequired}
              onChange={e => setForm(f => ({ ...f, hoursRequired: e.target.value }))}
            />
            <input
              className={modalStyles.input}
              placeholder="Total Spots"
              type="number"
              value={form.totalSpots}
              onChange={e => setForm(f => ({ ...f, totalSpots: e.target.value }))}
            />
          </div>
          <select
            className={modalStyles.input}
            value={form.category}
            onChange={e => setForm(f => ({ ...f, category: e.target.value as Category }))}
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <button className={modalStyles.submitBtnCyan} onClick={handleAdd}>
            Create Opportunity
          </button>
        </div>
      </Modal>
    </div>
  );
}
