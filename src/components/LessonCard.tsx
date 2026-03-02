import React from 'react';
import './LessonCard.css';

interface LessonCardProps {
  title: string;
  content: string;
}

const LessonCard: React.FC<LessonCardProps> = ({ title, content }) => {
  return (
    <div className="lesson-card">
      <h4>{title}</h4>
      <p>{content}</p>
    </div>
  );
};

export default LessonCard;
