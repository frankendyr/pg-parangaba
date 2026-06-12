import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { families } from '../data/families';
import './FamilyDetail.css';

export default function FamilyDetail() {
  const { id } = useParams();
  const family = families.find(f => f.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!family) {
    return (
      <div className="app-container not-found">
        <h2>Família não encontrada</h2>
        <Link to="/">Voltar para o início</Link>
      </div>
    );
  }

  const imgSrc = family.image || 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop';

  return (
    <div className="app-container family-detail-container">
      <Link to="/" className="back-button glass-panel fade-in">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </Link>

      <div className="hero-section fade-in">
        <img src={imgSrc} alt={`Família ${family.title}`} className="hero-image" />
      </div>

      <div className="details-card slide-up">
        <h1 className="family-names">{family.title}</h1>
        
        <div className="members-section">
          {family.members.map((member, idx) => (
            <div key={idx} className="member-info">
              <h3 className="member-name">{member.name}</h3>
              
              <div className="meaning-badge">
                <span className="meaning-label">Significa</span>
                <p className="meaning-text">{member.meaning}</p>
              </div>

              <ul className="member-details">
                <li><strong>Origem:</strong> {member.origin}</li>
                <li><strong>Identidade:</strong> {member.identity}</li>
              </ul>
            </div>
          ))}
        </div>

        {/* A Cereja do Bolo */}
        <div className="prophetic-section">
          <div className="prophetic-content">
            <span className="cherry-icon">✨</span>
            <h3 className="prophetic-title">Mensagem</h3>
            <p className="prophetic-word">{family.message}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
