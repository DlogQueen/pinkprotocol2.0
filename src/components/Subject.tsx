import React from 'react';
import Class from './Class';
import './Subject.css';

interface Lesson {
  title: string;
  content: string;
}

interface ClassData {
  title: string;
  lessons: Lesson[];
}

interface SubjectProps {
  title: string;
  classes: ClassData[];
}

const Subject: React.FC<SubjectProps> = ({ title, classes }) => {
  return (
    <div className="subject-container">
      <h2 className="subject-title">{title}</h2>
      <div className="classes-container">
        {classes.map((classData, index) => (
          <Class key={index} title={classData.title} lessons={classData.lessons} />
        ))}
      </div>
    </div>
  );
};

export default Subject;
