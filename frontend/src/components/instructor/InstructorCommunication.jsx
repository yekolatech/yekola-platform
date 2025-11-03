import React from 'react';
import InstructorNavigation from './InstructorNavigation.jsx';

const InstructorCommunication = () => {
  return (
    <div className="instructor-page">
      <header className="dashboard-header">
        <h1>Communication</h1>
        <p>Communiquez avec vos étudiants</p>
      </header>
      
      <InstructorNavigation />
      
      <div className="content-card">
        <h3>Messages et Forum</h3>
        <p>Interface de communication en développement...</p>
      </div>
    </div>
  );
};

export default InstructorCommunication;