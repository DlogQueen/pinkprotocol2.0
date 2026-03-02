import React from 'react';
import './Mistresses.css';
import SimulatedMistress from '../components/SimulatedMistress';
import MistressCard from '../components/MistressCard';
import { useCacheBuster } from '../useCacheBuster';

const mistressBaseData = [
  {
    name: 'Mistress Helena',
    title: 'The Velvet Disciplinarian',
    specialty: 'Structured training and etiquette.',
    prompt: 'an%20abstract%20representation%20of%20authority%2C%20a%20single%2C%20ornate%20obsidian%20throne%20with%20subtle%20pink%20velvet%20cushions%2C%20in%20a%20vast%2C%20dark%2C%20minimalist%20hall%2C%20powerful%20and%20imposing'
  },
  {
    name: 'Goddess Kaelida',
    title: 'The Empathic Guide',
    specialty: 'Emotional exploration and sensual awakening.',
    prompt: 'an%20abstract%20representation%20of%20empathy%2C%20two%20hands%20made%20of%20glowing%20pink%20light%2C%20gently%20cradling%20a%20swirling%20nebula%20of%20data%20and%20emotions%2C%20dark%20background'
  },
  {
    name: 'Lady Seraphina',
    title: 'The Mindful Mentor',
    specialty: 'Psychological D/s and long-term transformation.',
    prompt: 'an%20abstract%20representation%20of%20wisdom%2C%20an%20intricate%2C%20glowing%20pink%20labyrinth%20seen%20from%20above%2C%20with%20a%20single%2C%20steady%20light%20at%20its%20center%2C%20dark%2C%20contemplative%20background'
  }
];

const Mistresses: React.FC = () => {
  const cacheKey = useCacheBuster();

  const mistressData = mistressBaseData.map(mistress => ({
    ...mistress,
    image: `https://core-normal.traeapi.us/api/ide/v1/text_to_image?prompt=${mistress.prompt}&image_size=square&t=${cacheKey}`
  }));

  return (
    <div className="mistresses-page">
      <SimulatedMistress />
      
      <div className="divider-container">
        <hr className="divider" />
        <span>Find Your Human Guide</span>
        <hr className="divider" />
      </div>

      <div className="mistress-grid">
        {mistressData.map((mistress, index) => (
          <MistressCard
            key={index}
            name={mistress.name}
            title={mistress.title}
            specialty={mistress.specialty}
            image={mistress.image}
          />
        ))}
      </div>
    </div>
  );
};

export default Mistresses;
