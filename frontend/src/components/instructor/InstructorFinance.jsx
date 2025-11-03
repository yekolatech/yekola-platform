import React from 'react';
import InstructorNavigation from './InstructorNavigation.jsx';

const InstructorFinance = () => {
  return (
    <div className="instructor-page">
      <header className="dashboard-header">
        <h1>Mes Revenus</h1>
        <p>Suivez vos revenus et performances financières</p>
      </header>
      
      <InstructorNavigation />
      
      <div className="content-card">
        <h3>Analytics Financiers</h3>
        <p>Interface des revenus instructeur en développement...</p>
      </div>
    </div>
  );
};

export default InstructorFinance;