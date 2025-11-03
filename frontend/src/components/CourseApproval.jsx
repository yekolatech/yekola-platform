import React, { useState, useEffect } from 'react';

const CourseApproval = () => {
  const [pendingCourses, setPendingCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Données mockées pour les cours en attente
    setPendingCourses([
      {
        id: '10',
        title: 'Advanced JavaScript Patterns',
        subtitle: 'Master modern JavaScript development',
        instructor: 'Mike Johnson',
        price: 49.99,
        category: 'Development',
        level: 'advanced',
        duration: '15 hours',
        students: 0,
        createdAt: '2024-10-22',
        description: 'Learn advanced JavaScript patterns and best practices for modern web development.'
      },
      {
        id: '11', 
        title: 'Digital Marketing Strategy 2024',
        subtitle: 'Latest trends in digital marketing',
        instructor: 'Sarah Davis',
        price: 39.99,
        category: 'Marketing',
        level: 'intermediate', 
        duration: '10 hours',
        students: 0,
        createdAt: '2024-10-21',
        description: 'Comprehensive digital marketing strategy course covering SEO, social media, and analytics.'
      },
      {
        id: '12',
        title: 'UI/UX Design for Developers',
        subtitle: 'Design principles for technical teams',
        instructor: 'Alex Chen',
        price: 44.99,
        category: 'Design',
        level: 'beginner',
        duration: '8 hours',
        students: 0,
        createdAt: '2024-10-20',
        description: 'Learn essential UI/UX design principles to create better user experiences.'
      }
    ]);
    setLoading(false);
  }, []);

  const handleApprove = (courseId) => {
    setPendingCourses(prev => prev.filter(course => course.id !== courseId));
    setSelectedCourse(null);
    setFeedback('');
    alert('Cours approuvé avec succès !');
  };

  const handleReject = (courseId) => {
    if (!feedback.trim()) {
      alert('Veuillez fournir une raison pour le rejet');
      return;
    }
    setPendingCourses(prev => prev.filter(course => course.id !== courseId));
    setSelectedCourse(null);
    setFeedback('');
    alert('Cours rejeté');
  };

  if (loading) {
    return <div className="loading">Chargement des cours...</div>;
  }

  return (
    <div className="course-approval">
      <div className="section-header">
        <h2>📚 Approbation des Cours</h2>
        <p>Examinez et approuvez les nouveaux cours soumis</p>
      </div>

      <div className="approval-stats">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Cours en Attente</h3>
            <div className="stat-value pending">{pendingCourses.length}</div>
          </div>
          <div className="stat-card">
            <h3>Approuvés ce Mois</h3>
            <div className="stat-value approved">12</div>
          </div>
          <div className="stat-card">
            <h3>Taux d'Approximation</h3>
            <div className="stat-value rate">85%</div>
          </div>
        </div>
      </div>

      <div className="pending-courses-section">
        <h3>📋 Cours en Attente d'Approximation ({pendingCourses.length})</h3>
        
        {pendingCourses.length === 0 ? (
          <div className="empty-state">
            <p>🎉 Aucun cours en attente d'approbation !</p>
          </div>
        ) : (
          <div className="courses-grid">
            {pendingCourses.map(course => (
              <div key={course.id} className="course-card pending">
                <div className="course-header">
                  <h4>{course.title}</h4>
                  <span className="status-badge status-pending">En Attente</span>
                </div>
                
                <div className="course-subtitle">{course.subtitle}</div>
                
                <div className="course-details">
                  <p><strong>Instructeur:</strong> {course.instructor}</p>
                  <p><strong>Catégorie:</strong> {course.category}</p>
                  <p><strong>Niveau:</strong> {course.level}</p>
                  <p><strong>Prix:</strong> ${course.price}</p>
                  <p><strong>Durée:</strong> {course.duration}</p>
                  <p><strong>Soumis le:</strong> {course.createdAt}</p>
                </div>

                <div className="course-description">
                  <p>{course.description}</p>
                </div>

                <div className="approval-actions">
                  <button 
                    className="btn-review"
                    onClick={() => setSelectedCourse(course)}
                  >
                    👁️ Examiner le Cours
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal d'examen du cours */}
      {selectedCourse && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Examiner le Cours</h3>
              <button 
                className="close-btn"
                onClick={() => setSelectedCourse(null)}
              >
                ✕
              </button>
            </div>

            <div className="course-review">
              <h4>{selectedCourse.title}</h4>
              <p className="course-subtitle">{selectedCourse.subtitle}</p>
              
              <div className="review-details">
                <p><strong>Instructeur:</strong> {selectedCourse.instructor}</p>
                <p><strong>Catégorie:</strong> {selectedCourse.category}</p>
                <p><strong>Niveau:</strong> {selectedCourse.level}</p>
                <p><strong>Prix:</strong> ${selectedCourse.price}</p>
                <p><strong>Durée:</strong> {selectedCourse.duration}</p>
                <p><strong>Description:</strong> {selectedCourse.description}</p>
              </div>
              
              <div className="review-feedback">
                <label>Feedback / Raison de la décision:</label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Donnez votre feedback sur le cours..."
                  rows="4"
                />
              </div>

              <div className="modal-actions">
                <button 
                  className="btn-reject"
                  onClick={() => handleReject(selectedCourse.id)}
                >
                  ❌ Rejeter le Cours
                </button>
                <button 
                  className="btn-approve"
                  onClick={() => handleApprove(selectedCourse.id)}
                >
                  ✅ Approuver le Cours
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseApproval;