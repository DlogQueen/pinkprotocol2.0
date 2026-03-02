import React from 'react';
import LessonCard from './LessonCard';
import './Class.css';

interface Lesson {
  title: string;
  content: string;
}

interface ClassProps {
  title: string;
  lessons: Lesson[];
}

const Class: React.FC<ClassProps> = ({ title, lessons }) => {
  return (
    <div className="class-container">
      <h3 className="class-title">{title}</h3>
      <div className="lessons-grid">
        {lessons.map((lesson, index) => (
          <LessonCard key={index} title={lesson.title} content={lesson.content} />
        ))}
      </div>
    </div>
  );
};

export default Class;
