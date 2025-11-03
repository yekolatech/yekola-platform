import React from 'react';
import InstructorNavigation from './InstructorNavigation.jsx';

const InstructorStudents = () => {
  return (
    <div className="instructor-page">
      <header className="dashboard-header">
        <h1>Gestion des Étudiants</h1>
        <p>Suivez la progression de vos étudiants</p>
      </header>
      
      <InstructorNavigation />
      
      <div className="content-card">
        <h3>Mes Étudiants</h3>
        <p>Interface de gestion des étudiants en développement...</p>
      </div>
    </div>
  );
};

export default InstructorStudents;