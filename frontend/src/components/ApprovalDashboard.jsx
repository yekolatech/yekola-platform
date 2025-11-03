import React, { useState, useEffect } from 'react';

const ApprovalDashboard = () => {
  const [approvalStats, setApprovalStats] = useState({
    pendingCourses: 0,
    pendingInstructors: 0,
    approvedThisWeek: 0,
    rejectionRate: 0
  });

  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    // Données mockées pour le dashboard d'approbation
    setApprovalStats({
      pendingCourses: 3,
      pendingInstructors: 2,
      approvedThisWeek: 8,
      rejectionRate: 12
    });

    setRecentActivity([
      { id: 1, type: 'course', action: 'approved', title: 'React Advanced', user: 'Jane Smith', time: '2 heures ago' },
      { id: 2, type: 'instructor', action: 'approved', title: 'Mike Johnson', user: 'Super Admin', time: '5 heures ago' },
      { id: 3, type: 'course', action: 'rejected', title: 'Python Basics', user: 'Sarah Wilson', time: '1 jour ago' },
      { id: 4, type: 'instructor', action: 'approved', title: 'David Brown', user: 'Super Admin', time: '2 jours ago' }
    ]);
  }, []);

  return (
    <div className="approval-dashboard">
      <div className="section-header">
        <h2>📊 Dashboard d'Approximation</h2>
        <p>Vue d'ensemble des activités d'approbation</p>
      </div>

      {/* Statistiques principales */}
      <div className="approval-stats-main">
        <div className="stats-grid">
          <div className="stat-card main">
            <div className="stat-icon">📚</div>
            <div className="stat-info">
              <h3>Cours en Attente</h3>
              <div className="stat-value">{approvalStats.pendingCourses}</div>
              <div className="stat-trend">🔼 2 cette semaine</div>
            </div>
          </div>

          <div className="stat-card main">
            <div className="stat-icon">👨‍🏫</div>
            <div className="stat-info">
              <h3>Instructeurs en Attente</h3>
              <div className="stat-value">{approvalStats.pendingInstructors}</div>
              <div className="stat-trend">🔽 1 cette semaine</div>
            </div>
          </div>

          <div className="stat-card main">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>Approuvés cette Semaine</h3>
              <div className="stat-value">{approvalStats.approvedThisWeek}</div>
              <div className="stat-trend">🔼 3 vs semaine dernière</div>
            </div>
          </div>

          <div className="stat-card main">
            <div className="stat-icon">📉</div>
            <div className="stat-info">
              <h3>Taux de Rejet</h3>
              <div className="stat-value">{approvalStats.rejectionRate}%</div>
              <div className="stat-trend">🔽 2% vs mois dernier</div>
            </div>
          </div>
        </div>
      </div>

      {/* Activité récente et actions rapides */}
      <div className="approval-content">
        <div className="recent-activity">
          <h3>🕐 Activité Récente</h3>
          <div className="activity-list">
            {recentActivity.map(activity => (
              <div key={activity.id} className="activity-item">
                <div className="activity-icon">
                  {activity.type === 'course' ? '📚' : '👨‍🏫'}
                </div>
                <div className="activity-details">
                  <div className="activity-title">
                    <strong>{activity.title}</strong>
                    <span className={`activity-action ${activity.action}`}>
                      {activity.action === 'approved' ? '✅ Approuvé' : '❌ Rejeté'}
                    </span>
                  </div>
                  <div className="activity-meta">
                    par {activity.user} • {activity.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="quick-actions">
          <h3>🚀 Actions Rapides</h3>
          <div className="action-buttons">
            <button className="action-btn primary">
              📚 Vérifier les Cours
              <span>{approvalStats.pendingCourses} en attente</span>
            </button>
            <button className="action-btn secondary">
              👨‍🏫 Examiner Instructeurs
              <span>{approvalStats.pendingInstructors} en attente</span>
            </button>
            <button className="action-btn success">
              📊 Voir Rapports
              <span>Analytics détaillés</span>
            </button>
            <button className="action-btn warning">
              ⚙️ Paramètres
              <span>Configurer l'approbation</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApprovalDashboard;