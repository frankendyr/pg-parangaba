import React from 'react';
import { Link } from 'react-router-dom';
import './FamilyCard.css';

export default function FamilyCard({ id, names, imageSrc }) {
  return (
    <Link to={`/familia/${id}`} className="family-card fade-in">
      <div className="card-image-container">
        <img src={imageSrc} alt={`Família ${names}`} className="card-image" />
        <div className="card-overlay">
          <h2 className="card-title">{names}</h2>
          <span className="card-action">Ver Detalhes →</span>
        </div>
      </div>
    </Link>
  );
}
