import React from 'react';
import './MistressCard.css';

interface MistressCardProps {
  name: string;
  title: string;
  specialty: string;
  image: string;
}

const MistressCard: React.FC<MistressCardProps> = ({ name, title, specialty, image }) => {
  return (
    <div className="mistress-card">
      <div className="mistress-card-image-container">
        <img src={image} alt={name} className="mistress-card-image" />
      </div>
      <div className="mistress-card-content">
        <h3>{name}</h3>
        <h4>{title}</h4>
        <p><strong>Specialty:</strong> {specialty}</p>
        <button>Request Guidance</button>
      </div>
    </div>
  );
};

export default MistressCard;
