import React from 'react';
import ProtocolTier from '../components/ProtocolTier';
import './Training.css';

// 2 Protocols -> 3 Subjects per Protocol -> 6 Lessons per Subject
const trainingData = [
  {
    protocol: 'The Pink Protocol',
    description: 'Master the fundamentals. These lessons will build the foundation of your new identity, teaching you the mindset, mannerisms, and dress of a true sissy.',
    subjects: [
      {
        title: 'Subject 1: Foundation & Identity',
        lessons: [
          { title: 'Lesson 1.1.1: Choosing Your Sissy Name', content: '' },
          { title: 'Lesson 1.1.2: Crafting Your Sissy Email', content: '' },
          { title: 'Lesson 1.1.3: The Psychology of a New Identity', content: '' }, // Mid-Term Here
          { title: 'Lesson 1.1.4: Journaling Your Journey', content: '' },
          { title: 'Lesson 1.1.5: Setting Your Intentions', content: '' },
          { title: 'Lesson 1.1.6: The Sissy Mantra', content: '' }, // Final Exam Here
        ]
      },
      { title: 'Subject 2: Wardrobe & Appearance', lessons: [/* 6 lessons */] },
      { title: 'Subject 3: Physical & Behavioral Feminization', lessons: [/* 6 lessons */] },
    ]
  },
  {
    protocol: 'Pink Protocol X',
    description: 'For the truly devoted. This advanced protocol delves into deep hypnotic conditioning, the psychology of power exchange, and rituals designed for total transformation.',
    isAdvanced: true,
    subjects: [
      { title: 'Subject 1: Advanced Mindset Conditioning', lessons: [/* 6 lessons */] },
      { title: 'Subject 2: The Art of Servitude', lessons: [/* 6 lessons */] },
      { title: 'Subject 3: Total Power Exchange', lessons: [/* 6 lessons */] },
    ]
  }
];

const Training: React.FC = () => {
  return (
    <div className="training-page">
      <h1>The Protocols of Transformation</h1>
      <p className="page-intro">
        A comprehensive, structured curriculum designed for total transformation. Each protocol builds upon the last, guiding you from foundational principles to advanced sissification.
      </p>

      {trainingData.map((protocol, index) => (
        <ProtocolTier 
          key={index}
          title={protocol.protocol}
          description={protocol.description}
          subjects={protocol.subjects}
          isAdvanced={protocol.isAdvanced}
        />
      ))}
    </div>
  );
};

export default Training;
