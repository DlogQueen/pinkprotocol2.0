import React from 'react';
import LessonCard from './LessonCard';
import './ProtocolTier.css';

interface Lesson {
  title: string;
  content: string;
}

interface Subject {
  title: string;
  lessons: Lesson[];
}

interface ProtocolTierProps {
  title: string;
  description: string;
  subjects: Subject[];
  isAdvanced?: boolean;
}

const ProtocolTier: React.FC<ProtocolTierProps> = ({ title, description, subjects, isAdvanced = false }) => {
  return (
    <section className={`protocol-tier ${isAdvanced ? 'advanced' : ''}`}>
      <h2>{title}</h2>
      <p className="tier-description">{description}</p>
      <div className="subjects-container">
        {subjects.map((subject, index) => (
          <div key={index} className="subject-section">
            <h3 className="subject-title">{subject.title}</h3>
            <div className="lessons-grid">
              {subject.lessons.map((lesson, lessonIndex) => (
                <LessonCard key={lessonIndex} title={lesson.title} content={lesson.content} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProtocolTier;
