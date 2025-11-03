import React, { useState, useEffect } from 'react';
import './InstructorStyles.css';

const InstructorDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    totalCourses: 0,
    totalStudents: 0,
    totalRevenue: 0,
    activeStudents: 0,
    recentEnrollments: [],
    popularCourses: [],
    coursePerformance: []
  });

  const [loading, setLoading] = useState(true);

  // Données mockées pour le développement
  useEffect(() => {
    const mockData = {
      totalCourses: 5,
      totalStudents: 142,
      totalRevenue: 3250,
      activeStudents: 87,
      recentEnrollments: [
        { id: 1, course: "Développement Web Avancé", date: "2025-10-26", studentCode: "Étudiant 24" },
        { id: 2, course: "React Masterclass", date: "2025-10-25", studentCode: "Étudiant 18" },
        { id: 3, course: "Node.js Fondamentaux", date: "2025-10-25", studentCode: "Étudiant 32" },
        { id: 4, course: "UI/UX Design", date: "2025-10-24", studentCode: "Étudiant 15" },
        { id: 5, course: "JavaScript Moderne", date: "2025-10-24", studentCode: "Étudiant 29" }
      ],
      popularCourses: [
        { id: 1, title: "Développement Web Avancé", enrollments: 45, completionRate: 78 },
        { id: 2, title: "React Masterclass", enrollments: 38, completionRate: 82 },
        { id: 3, title: "JavaScript Moderne", enrollments: 35, completionRate: 65 },
        { id: 4, title: "Node.js Fondamentaux", enrollments: 28, completionRate: 71 },
        { id: 5, title: "UI/UX Design", enrollments: 25, completionRate: 88 }
      ],
      coursePerformance: [
        { course: "Développement Web", revenue: 1200, students: 45 },
        { course: "React Masterclass", revenue: 950, students: 38 },
        { course: "JavaScript Moderne", revenue: 650, students: 35 },
        { course: "Node.js Fondamentaux", revenue: 450, students: 28 }
      ]
    };

    setDashboardData(mockData);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="instructor-dashboard loading">
        <div className="loading-spinner">Chargement du tableau de bord...</div>
      </div>
    );
  }

  return (
    <div className="instructor-dashboard">
      {/* En-tête */}
      <header className="dashboard-header">
        <h1>Tableau de Bord Instructeur</h1>
        <p>Vue d'ensemble de vos cours et performances</p>
      </header>

      {/* Métriques principales */}
      <section className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon">📚</div>
          <div className="metric-content">
            <h3>Cours Actifs</h3>
            <span className="metric-value">{dashboardData.totalCourses}</span>
            <span className="metric-label">cours publiés</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">👥</div>
          <div className="metric-content">
            <h3>Étudiants</h3>
            <span className="metric-value">{dashboardData.totalStudents}</span>
            <span className="metric-label">étudiants inscrits</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">💰</div>
          <div className="metric-content">
            <h3>Revenus</h3>
            <span className="metric-value">${dashboardData.totalRevenue}</span>
            <span className="metric-label">revenus totaux</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon">📈</div>
          <div className="metric-content">
            <h3>Activité</h3>
            <span className="metric-value">{dashboardData.activeStudents}</span>
            <span className="metric-label">étudiants actifs</span>
          </div>
        </div>
      </section>

      {/* Contenu principal en deux colonnes */}
      <section className="dashboard-content">
        {/* Colonne gauche - Inscriptions récentes */}
        <div className="content-column">
          <div className="content-card">
            <h3>Inscriptions Récentes</h3>
            <div className="enrollments-list">
              {dashboardData.recentEnrollments.map(enrollment => (
                <div key={enrollment.id} className="enrollment-item">
                  <div className="enrollment-info">
                    <strong>{enrollment.course}</strong>
                    <span>{enrollment.studentCode}</span>
                  </div>
                  <div className="enrollment-date">
                    {new Date(enrollment.date).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Colonne droite - Cours populaires */}
        <div className="content-column">
          <div className="content-card">
            <h3>Cours les Plus Populaires</h3>
            <div className="courses-list">
              {dashboardData.popularCourses.map(course => (
                <div key={course.id} className="course-item">
                  <div className="course-title">{course.title}</div>
                  <div className="course-stats">
                    <span className="enrollment-count">{course.enrollments} étudiants</span>
                    <span className="completion-rate">{course.completionRate}% complétion</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Performance des cours */}
      <section className="performance-section">
        <div className="content-card">
          <h3>Performance par Cours</h3>
          <div className="performance-grid">
            {dashboardData.coursePerformance.map((course, index) => (
              <div key={index} className="performance-item">
                <div className="course-name">{course.course}</div>
                <div className="performance-stats">
                  <div className="stat">
                    <span className="stat-value">${course.revenue}</span>
                    <span className="stat-label">Revenus</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{course.students}</span>
                    <span className="stat-label">Étudiants</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default InstructorDashboard;