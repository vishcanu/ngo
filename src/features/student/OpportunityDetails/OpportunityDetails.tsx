import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Clock, MapPin, Calendar, Users, CheckCircle } from 'lucide-react';
import { Avatar } from '../../../components/ui/Avatar/Avatar';
import { TagBadge } from '../../../components/ui/Badge/Badge';
import { Button } from '../../../components/ui/Button/Button';
import { opportunities } from '../../../utils/mockData';
import styles from './OpportunityDetails.module.css';

export function OpportunityDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [applied, setApplied] = useState(false);

  const opp = opportunities.find((o) => o.id === id);

  if (!opp) {
    return (
      <div style={{ padding: 32, textAlign: 'center' }}>
        <p>Opportunity not found.</p>
        <Button variant="secondary" onClick={() => navigate('/student')}>
          Go Home
        </Button>
      </div>
    );
  }

  const filledPercent =
    ((opp.totalSpots - opp.spotsLeft) / opp.totalSpots) * 100;

  return (
    <div className={styles.page}>
      {/* Banner */}
      <div className={styles.banner}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          <ChevronLeft size={20} />
        </button>
        <span className={styles.bannerEmoji}>{opp.ngo.logo}</span>
        <div className={styles.bannerOverlay} />
      </div>

      {/* Content */}
      <div className={styles.content}>
        {/* NGO */}
        <div className={styles.ngoRow}>
          <Avatar emoji={opp.ngo.logo} size="lg" />
          <div className={styles.ngoInfo}>
            <div className={styles.ngoName}>{opp.ngo.name}</div>
            <div className={styles.ngoLocation}>{opp.ngo.location}</div>
          </div>
        </div>

        {/* Title */}
        <h1 className={styles.title}>{opp.title}</h1>

        {/* Tags */}
        <div className={styles.tags}>
          {opp.tags.map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>

        {/* Info Grid */}
        <div className={styles.infoGrid}>
          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>
              <Clock size={18} />
            </div>
            <div>
              <div className={styles.infoLabel}>Duration</div>
              <div className={styles.infoValue}>{opp.hoursRequired} hours</div>
            </div>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>
              <Calendar size={18} />
            </div>
            <div>
              <div className={styles.infoLabel}>Date</div>
              <div className={styles.infoValue}>
                {new Date(opp.date).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                })}
              </div>
            </div>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>
              <MapPin size={18} />
            </div>
            <div>
              <div className={styles.infoLabel}>Location</div>
              <div className={styles.infoValue}>{opp.location.split(',')[0]}</div>
            </div>
          </div>
          <div className={styles.infoCard}>
            <div className={styles.infoIcon}>
              <Users size={18} />
            </div>
            <div>
              <div className={styles.infoLabel}>Spots Left</div>
              <div className={styles.infoValue}>
                {opp.spotsLeft}/{opp.totalSpots}
              </div>
            </div>
          </div>
        </div>

        {/* Spots progress */}
        <div className={styles.spotsBar}>
          <div className={styles.spotsLabel}>
            <span>Spots filled</span>
            <span>{Math.round(filledPercent)}%</span>
          </div>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${filledPercent}%` }}
            />
          </div>
        </div>

        {/* Description */}
        <div className={styles.descSection}>
          <h2 className={styles.descTitle}>About this opportunity</h2>
          <p className={styles.descText}>{opp.fullDescription}</p>
        </div>

        {/* NGO Description */}
        <div className={styles.descSection}>
          <h2 className={styles.descTitle}>About {opp.ngo.name}</h2>
          <p className={styles.descText}>{opp.ngo.description}</p>
        </div>
      </div>

      {/* Sticky Apply */}
      <div className={styles.stickyApply}>
        <div>
          <div className={styles.hoursLabel}>Hours</div>
          <div className={styles.hoursValue}>{opp.hoursRequired}h</div>
        </div>
        {applied ? (
          <Button
            variant="primary"
            size="lg"
            fullWidth
            className={styles.appliedBtn}
            disabled
          >
            <CheckCircle size={18} /> Applied!
          </Button>
        ) : (
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={() => setApplied(true)}
          >
            Apply Now
          </Button>
        )}
      </div>
    </div>
  );
}
