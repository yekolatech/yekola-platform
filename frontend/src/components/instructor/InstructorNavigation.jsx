import React from 'react';

const InstructorNavigation = () => {
  const navItems = [
    { id: 'instructor', label: 'Tableau de Bord', icon: '📊' },
    { id: 'instructor-courses', label: 'Mes Cours', icon: '📚' },
    { id: 'instructor-students', label: 'Étudiants', icon: '👥' },
    { id: 'instructor-finance', label: 'Finances', icon: '💰' },
    { id: 'instructor-communication', label: 'Communication', icon: '💬' }
  ];

  const handleNavigation = (viewId) => {
    // Cette fonction sera connectée plus tard à votre système de navigation
    console.log('Navigation vers:', viewId);
    // Pour l'instant, on recharge la page avec le bon hash
    window.location.hash = viewId;
  };

  return (
    <nav className="instructor-nav">
      <div className="nav-header">
        <h3>Espace Instructeur</h3>
      </div>
      <ul className="nav-menu">
        {navItems.map(item => (
          <li key={item.id} className="nav-item">
            <button 
              className="nav-link"
              onClick={() => handleNavigation(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default InstructorNavigation;