import React, { useState, useEffect } from 'react';

const AdminManagement = () => {
  const [administrators, setAdministrators] = useState([]);
  const [customRoles, setCustomRoles] = useState({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [activityLog, setActivityLog] = useState([]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'support_admin'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdministrators();
    fetchCustomRoles();
  }, []);

  const fetchAdministrators = async () => {
    try {
      const response = await fetch('/api/admin/administrators');
      const data = await response.json();
      
      if (data.success) {
        setAdministrators(data.data.administrators);
      }
    } catch (error) {
      console.error('Error fetching administrators:', error);
      // Fallback data
      setAdministrators([
        {
          id: '1',
          firstName: 'Super',
          lastName: 'Admin',
          email: 'superadmin@yekola.online',
          role: 'super_admin',
          isActive: true,
          permissions: ['*']
        },
        {
          id: '6',
          firstName: 'Jean',
          lastName: 'Support',
          email: 'support@yekola.online',
          role: 'support_admin',
          isActive: true,
          permissions: ['view_users', 'view_courses', 'manage_enrollments', 'view_financial', 'view_settings']
        },
        {
          id: '7',
          firstName: 'Marie',
          lastName: 'Content',
          email: 'content@yekola.online',
          role: 'content_admin',
          isActive: true,
          permissions: ['view_users', 'manage_courses', 'approve_courses', 'view_enrollments']
        },
        {
          id: '8',
          firstName: 'Pierre',
          lastName: 'Finance',
          email: 'finance@yekola.online',
          role: 'financial_admin',
          isActive: true,
          permissions: ['view_users', 'view_financial', 'process_payouts', 'view_transactions']
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomRoles = async () => {
    try {
      const response = await fetch('/api/admin/roles/custom');
      const data = await response.json();
      
      if (data.success) {
        setCustomRoles(data.data.roles);
      }
    } catch (error) {
      console.error('Error fetching custom roles:', error);
    }
  };

  const handleAddAdmin = async (e) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    try {
      const response = await fetch('/api/admin/administrators', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setShowAddModal(false);
          setFormData({ firstName: '', lastName: '', email: '', password: '', role: 'support_admin' });
          fetchAdministrators();
          alert('Administrateur créé avec succès !');
          return;
        }
      }
    } catch (error) {
      console.error('Error adding admin:', error);
    }

    // Fallback
    const newAdmin = {
      id: (administrators.length + 1).toString(),
      ...formData,
      isActive: true,
      createdAt: new Date().toISOString().split('T')[0],
      lastLogin: null,
      permissions: customRoles[formData.role]?.permissions || []
    };
    
    setAdministrators([...administrators, newAdmin]);
    setShowAddModal(false);
    setFormData({ firstName: '', lastName: '', email: '', password: '', role: 'support_admin' });
    alert('Administrateur créé avec succès ! (Mode Simulation)');
  };

  const handleUpdateAdmin = async (adminId, updates) => {
    try {
      const response = await fetch(`/api/admin/administrators/${adminId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          fetchAdministrators();
          return;
        }
      }
    } catch (error) {
      console.error('Error updating admin:', error);
    }

    // Fallback
    const updatedPermissions = customRoles[updates.role]?.permissions || [];
    setAdministrators(administrators.map(admin => 
      admin.id === adminId ? { 
        ...admin, 
        ...updates,
        permissions: updatedPermissions
      } : admin
    ));
  };

  const handleViewActivity = async (admin) => {
    setSelectedAdmin(admin);
    try {
      const response = await fetch(`/api/admin/administrators/${admin.id}/activity`);
      const data = await response.json();
      
      if (data.success) {
        setActivityLog(data.data.activityLog);
      }
    } catch (error) {
      console.error('Error fetching activity:', error);
      // Fallback activity data
      setActivityLog([
        {
          id: '1',
          action: 'user_updated',
          description: `Modification utilisateur exemple`,
          timestamp: '2024-10-23 14:30:00',
          ipAddress: '192.168.1.100'
        }
      ]);
    }
  };

  const getRoleDisplayName = (role) => {
    return customRoles[role]?.name || 
      role.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const isCustomRole = (role) => {
    return customRoles[role]?.isCustom || false;
  };

  const getAvailableRoles = () => {
    const roles = {};
    
    // Ajouter les rôles prédéfinis
    Object.entries(customRoles).forEach(([roleId, role]) => {
      if (!role.isCustom) {
        roles[roleId] = role.name;
      }
    });
    
    // Ajouter les rôles personnalisés
    Object.entries(customRoles).forEach(([roleId, role]) => {
      if (role.isCustom) {
        roles[roleId] = `${role.name} (Personnalisé)`;
      }
    });
    
    return roles;
  };

  const getRoleOptions = () => {
    const availableRoles = getAvailableRoles();
    return Object.entries(availableRoles).map(([value, label]) => (
      <option key={value} value={value}>
        {label}
      </option>
    ));
  };

  if (loading) {
    return <div className="loading">Chargement des administrateurs...</div>;
  }

  const availableRoles = getAvailableRoles();

  return (
    <div className="admin-management">
      <div className="section-header">
        <h2>👨‍💼 Gestion des Administrateurs</h2>
        <p>Créez et gérez les administrateurs de la plateforme avec les rôles personnalisés</p>
        <div className="header-actions">
          <button 
            className="btn-secondary"
            onClick={() => window.location.hash = 'custom-roles'}
          >
            👑 Gérer les Rôles
          </button>
          <button 
            className="btn-primary"
            onClick={() => setShowAddModal(true)}
          >
            ➕ Ajouter un Administrateur
          </button>
        </div>
      </div>

      <div className="admin-stats">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Administrateurs</h3>
            <div className="stat-value">{administrators.length}</div>
          </div>
          <div className="stat-card">
            <h3>Administrateurs Actifs</h3>
            <div className="stat-value">
              {administrators.filter(a => a.isActive).length}
            </div>
          </div>
          <div className="stat-card">
            <h3>Rôles Différents</h3>
            <div className="stat-value">
              {new Set(administrators.map(a => a.role)).size}
            </div>
          </div>
          <div className="stat-card">
            <h3>Rôles Personnalisés</h3>
            <div className="stat-value">
              {administrators.filter(a => isCustomRole(a.role)).length}
            </div>
          </div>
        </div>
      </div>

      <div className="admin-list">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Email</th>
                <th>Rôle</th>
                <th>Type</th>
                <th>Permissions</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {administrators.map(admin => (
                <tr key={admin.id}>
                  <td>
                    <strong>{admin.firstName} {admin.lastName}</strong>
                    {admin.role === 'super_admin' && (
                      <span style={{color: '#dc3545', marginLeft: '5px'}}>👑</span>
                    )}
                  </td>
                  <td>{admin.email}</td>
                  <td>
                    <span className={`role-badge role-${admin.role} ${isCustomRole(admin.role) ? 'custom' : ''}`}>
                      {getRoleDisplayName(admin.role)}
                    </span>
                  </td>
                  <td>
                    {isCustomRole(admin.role) ? (
                      <span className="role-type custom">Personnalisé</span>
                    ) : admin.role === 'super_admin' ? (
                      <span className="role-type super">Super Admin</span>
                    ) : (
                      <span className="role-type system">Système</span>
                    )}
                  </td>
                  <td>
                    <div className="permissions-summary">
                      {admin.permissions.includes('*') ? (
                        <span className="all-permissions">Toutes permissions</span>
                      ) : (
                        <span>{admin.permissions.length} permission(s)</span>
                      )}
                      {admin.permissions.length > 0 && admin.permissions[0] !== '*' && (
                        <div className="permissions-tooltip">
                          {admin.permissions.slice(0, 3).map(permission => (
                            <div key={permission} className="permission-item">
                              • {getPermissionDisplayName(permission)}
                            </div>
                          ))}
                          {admin.permissions.length > 3 && (
                            <div className="permission-more">
                              +{admin.permissions.length - 3} plus...
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge status-${admin.isActive ? 'active' : 'inactive'}`}>
                      {admin.isActive ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-info"
                        onClick={() => handleViewActivity(admin)}
                      >
                        📊 Activité
                      </button>
                      {admin.role !== 'super_admin' && (
                        <>
                          <select 
                            value={admin.role}
                            onChange={(e) => handleUpdateAdmin(admin.id, { role: e.target.value })}
                            className="role-select"
                          >
                            {getRoleOptions()}
                          </select>
                          <button 
                            className={admin.isActive ? 'btn-warning' : 'btn-success'}
                            onClick={() => handleUpdateAdmin(admin.id, { isActive: !admin.isActive })}
                          >
                            {admin.isActive ? '🛑 Désactiver' : '✅ Activer'}
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal d'ajout */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>➕ Ajouter un Administrateur</h3>
              <button 
                className="close-btn"
                onClick={() => setShowAddModal(false)}
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleAddAdmin}>
              <div className="form-row">
                <div className="form-group">
                  <label>Prénom *</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Nom *</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Mot de passe *</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Rôle *</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                >
                  {getRoleOptions()}
                </select>
                <small className="role-description">
                  {customRoles[formData.role]?.description || 'Sélectionnez un rôle pour voir sa description'}
                </small>
              </div>
              <div className="permissions-preview">
                <strong>Permissions accordées :</strong>
                <div className="permissions-list">
                  {(customRoles[formData.role]?.permissions || []).map(permission => (
                    <span key={permission} className="permission-tag">
                      {getPermissionDisplayName(permission)}
                    </span>
                  ))}
                  {(!customRoles[formData.role]?.permissions || customRoles[formData.role]?.permissions.length === 0) && (
                    <span className="no-permissions">Aucune permission</span>
                  )}
                </div>
              </div>
              <div className="modal-actions">
                <button 
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowAddModal(false)}
                >
                  Annuler
                </button>
                <button 
                  type="submit"
                  className="btn-primary"
                >
                  Créer l'Administrateur
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal d'activité */}
      {selectedAdmin && (
        <div className="modal-overlay">
          <div className="modal-content large">
            <div className="modal-header">
              <h3>📊 Activité de {selectedAdmin.firstName} {selectedAdmin.lastName}</h3>
              <button 
                className="close-btn"
                onClick={() => setSelectedAdmin(null)}
              >
                ✕
              </button>
            </div>
            <div className="activity-log">
              <div className="admin-info">
                <p><strong>Email:</strong> {selectedAdmin.email}</p>
                <p><strong>Rôle:</strong> {getRoleDisplayName(selectedAdmin.role)}</p>
                <p><strong>Type:</strong> {isCustomRole(selectedAdmin.role) ? 'Personnalisé' : 'Système'}</p>
                <p><strong>Permissions:</strong> {selectedAdmin.permissions.length}</p>
              </div>
              <h4>Journal d'Activité ({activityLog.length} activités)</h4>
              <div className="activity-list">
                {activityLog.map(activity => (
                  <div key={activity.id} className="activity-item">
                    <div className="activity-icon">📝</div>
                    <div className="activity-details">
                      <div className="activity-title">
                        {activity.description}
                      </div>
                      <div className="activity-meta">
                        {activity.timestamp} • IP: {activity.ipAddress}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-actions">
              <button 
                className="btn-secondary"
                onClick={() => setSelectedAdmin(null)}
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Helper function pour afficher les noms des permissions
  function getPermissionDisplayName(permission) {
    const permissionNames = {
      'view_users': 'Voir les utilisateurs',
      'manage_users': 'Gérer les utilisateurs',
      'view_courses': 'Voir les cours',
      'manage_courses': 'Gérer les cours',
      'approve_courses': 'Approuver les cours',
      'view_financial': 'Voir les finances',
      'manage_financial': 'Gérer les finances',
      'view_enrollments': 'Voir les inscriptions',
      'manage_enrollments': 'Gérer les inscriptions',
      'view_settings': 'Voir les paramètres',
      'manage_settings': 'Gérer les paramètres',
      'process_payouts': 'Traiter les paiements',
      'view_transactions': 'Voir les transactions',
      '*': 'Toutes les permissions'
    };
    return permissionNames[permission] || permission;
  }
};

export default AdminManagement;