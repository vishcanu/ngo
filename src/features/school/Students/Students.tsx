import { useState, useMemo } from 'react';
import { Search, Plus } from 'lucide-react';
import { Header } from '../../../components/layout/Header/Header';
import { Modal, modalStyles } from '../../../components/ui/Modal/Modal';
import { schoolStudents as initialStudents } from '../../../utils/mockData';
import type { SchoolStudent } from '../../../types';
import styles from './Students.module.css';

const filters = ['All', 'Active', 'Inactive'];
const avatars = ['👤', '👩', '👦', '👧'];
const grades = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

const emptyForm = { name: '', grade: 'Grade 10', avatar: '👤' };

export default function Students() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [students, setStudents] = useState<SchoolStudent[]>(initialStudents);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => {
    let list = students;
    if (filter !== 'All') {
      list = list.filter(s => s.status === filter.toLowerCase());
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(s => s.name.toLowerCase().includes(q));
    }
    return list;
  }, [search, filter, students]);

  const handleAdd = () => {
    if (!form.name.trim()) return;
    const newStudent: SchoolStudent = {
      id: `ss-${Date.now()}`,
      name: form.name,
      avatar: form.avatar,
      grade: form.grade,
      totalHours: 0,
      activitiesCount: 0,
      status: 'active',
    };
    setStudents(prev => [newStudent, ...prev]);
    setForm(emptyForm);
    setShowForm(false);
  };

  return (
    <div className={styles.page}>
      <Header title="Students" />

      <div className={styles.searchBar}>
        <div className={styles.searchRow}>
          <div className={styles.searchWrap}>
            <Search size={16} className={styles.searchIcon} />
            <input
              className={styles.searchInput}
              placeholder="Search students…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <button className={styles.addBtn} onClick={() => setShowForm(true)}>
            <Plus size={16} />
          </button>
        </div>
      </div>

      <div className={styles.filters}>
        {filters.map(f => (
          <button
            key={f}
            className={filter === f ? styles.filterBtnActive : styles.filterBtn}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className={styles.summary}>{filtered.length} students</div>

      <div className={styles.list}>
        {filtered.map(student => (
          <div key={student.id} className={styles.studentCard}>
            <div className={styles.avatar}>{student.avatar}</div>
            <div className={styles.info}>
              <div className={styles.studentName}>
                <span className={student.status === 'active' ? styles.dotActive : styles.dotInactive} />
                {student.name}
              </div>
              <div className={styles.meta}>Grade {student.grade} · {student.activitiesCount} activities</div>
            </div>
            <div className={styles.hoursCol}>
              <div className={styles.hours}>{student.totalHours}</div>
              <div className={styles.hoursLabel}>hours</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.spacer} />

      <Modal title="Add Student" open={showForm} onClose={() => setShowForm(false)}>
        <div className={modalStyles.form}>
          <input
            className={modalStyles.input}
            placeholder="Student name"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          />
          <select
            className={modalStyles.input}
            value={form.grade}
            onChange={e => setForm(f => ({ ...f, grade: e.target.value }))}
          >
            {grades.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
          <div>
            <label className={styles.avatarLabel}>Avatar</label>
            <div className={styles.avatarPicker}>
              {avatars.map(a => (
                <button
                  key={a}
                  type="button"
                  className={form.avatar === a ? styles.avatarOptionActive : styles.avatarOption}
                  onClick={() => setForm(f => ({ ...f, avatar: a }))}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
          <button className={modalStyles.submitBtn} onClick={handleAdd}>
            Add Student
          </button>
        </div>
      </Modal>
    </div>
  );
}
