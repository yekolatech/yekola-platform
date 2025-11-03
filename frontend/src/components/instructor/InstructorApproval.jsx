import React, { useState, useEffect } from 'react';

const InstructorApproval = () => {
  const [pendingInstructors, setPendingInstructors] = useState([]);
  const [stats, setStats] = useState(null);
  const [selectedInstructor, setSelectedInstructor] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Données mockées pour tester
    const mockInstructors = [
      {
        id: '5',
        email: 'mike.johnson@email.com',
        firstName: 'Mike',
        lastName: 'Johnson',
        role: 'instructor',
        approvalStatus: 'pending',
        isActive: false,
        createdAt: '2024-01-10',
        lastLogin: '2024-10-26'
      },
      {
        id: '9',
        email: 'new.instructor@email.com',
        firstName: 'Sarah',
        lastName: 'Davis',
        role: 'instructor',
        approvalStatus: 'pending',
        isActive: false,
        createdAt: '2024-10-23',
        lastLogin: null
      }
    ];

    const mockStats = {
      totalInstructors: 3,
      pendingInstructors: 2,
      approvedInstructors: 1,
      rejectedInstructors: 0,
      approvalRate: 33
    };

    setPendingInstructors(mockInstructors);
    setStats(mockStats);
    setLoading(false);
  }, []);

  const handleApprove = async (instructorId) => {
    try {
      const response = await fetch(`/api/admin/instructors/${instructorId}/approve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes: feedback })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          alert('Instructeur approuvé avec succès !');
          setSelectedInstructor(null);
          setFeedback('');
          // Recharger les données
          setPendingInstructors(prev => 
            prev.filter(instructor => instructor.id !== instructorId)
          );
          return;
        }
      }
    } catch (error) {
      console.error('Error:', error);
    }
    
    // Fallback si API ne répond pas
    setPendingInstructors(prev => 
      prev.filter(instructor => instructor.id !== instructorId)
    );
    setSelectedInstructor(null);
    setFeedback('');
    alert('Instructeur approuvé ! (Mode Simulation)');
  };

  const handleReject = async (instructorId) => {
    if (!feedback.trim()) {
      alert('Veuillez fournir une raison pour le rejet');
      return;
    }

    try {
      const response = await fetch(`/api/admin/instructors/${instructorId}/reject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason: feedback })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          alert('Instructeur rejeté');
          setSelectedInstructor(null);
          setFeedback('');
          setPendingInstructors(prev => 
            prev.filter(instructor => instructor.id !== instructorId)
          );
          return;
        }
      }
    } catch (error) {
      console.error('Error:', error);
    }
    
    // Fallback
    setPendingInstructors(prev => 
      prev.filter(instructor => instructor.id !== instructorId)
    );
    setSelectedInstructor(null);
    setFeedback('');
    alert('Instructeur rejeté (Mode Simulation)');
  };

  if (loading) {
    return <div className="loading">Chargement des instructeurs...</div>;
  }

  return (
    <div className="instructor-approval">
      <div className="section-header">
        <h2>👨‍🏫 Approbation des Instructeurs</h2>
        <p>Gérez les demandes d'inscription des nouveaux instructeurs</p>
      </div>

      {/* Statistiques */}
      {stats && (
        <div className="approval-stats">
          <div className="stats-grid">
            <div className="stat-card">
              <h3>En Attente</h3>
              <div className="stat-value pending">{stats.pendingInstructors}</div>
            </div>
            <div className="stat-card">
              <h3>Approuvés</h3>
              <div className="stat-value approved">{stats.approvedInstructors}</div>
            </div>
            <div className="stat-card">
              <h3>Rejetés</h3>
              <div className="stat-value rejected">{stats.rejectedInstructors}</div>
            </div>
            <div className="stat-card">
              <h3>Taux d'Approximation</h3>
              <div className="stat-value rate">{stats.approvalRate}%</div>
            </div>
          </div>
        </div>
      )}

      {/* Liste des instructeurs en attente */}
      <div className="pending-instructors-section">
        <h3>📋 Instructeurs en Attente ({pendingInstructors.length})</h3>
        
        {pendingInstructors.length === 0 ? (
          <div className="empty-state">
            <p>🎉 Aucun instructeur en attente d'approbation !</p>
          </div>
        ) : (
          <div className="instructors-grid">
            {pendingInstructors.map(instructor => (
              <div key={instructor.id} className="instructor-card pending">
                <div className="instructor-header">
                  <h4>{instructor.firstName} {instructor.lastName}</h4>
                  <span className="status-badge status-pending">En Attente</span>
                </div>
                
                <div className="instructor-details">
                  <p><strong>Email:</strong> {instructor.email}</p>
                  <p><strong>Inscrit le:</strong> {instructor.createdAt}</p>
                  <p><strong>Dernière connexion:</strong> {instructor.lastLogin || 'Jamais'}</p>
                </div>

                <div className="approval-actions">
                  <button 
                    className="btn-review"
                    onClick={() => setSelectedInstructor(instructor)}
                  >
                    👁️ Examiner
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal d'examen */}
      {selectedInstructor && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Examiner l'Instructeur</h3>
              <button 
                className="close-btn"
                onClick={() => setSelectedInstructor(null)}
              >
                ✕
              </button>
            </div>

            <div className="instructor-review">
              <h4>{selectedInstructor.firstName} {selectedInstructor.lastName}</h4>
              <div className="review-details">
                <p><strong>Email:</strong> {selectedInstructor.email}</p>
                <p><strong>Date d'inscription:</strong> {selectedInstructor.createdAt}</p>
                <p><strong>Dernière activité:</strong> {selectedInstructor.lastLogin || 'Aucune'}</p>
              </div>
              
              <div className="review-feedback">
                <label>Notes / Raison:</label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Donnez votre feedback..."
                  rows="4"
                />
              </div>

              <div className="modal-actions">
                <button 
                  className="btn-reject"
                  onClick={() => handleReject(selectedInstructor.id)}
                >
                  ❌ Rejeter
                </button>
                <button 
                  className="btn-approve"
                  onClick={() => handleApprove(selectedInstructor.id)}
                >
                  ✅ Approuver
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstructorApproval;