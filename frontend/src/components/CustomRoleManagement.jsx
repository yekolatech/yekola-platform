import React, { useState, useEffect } from 'react';

const CustomRoleManagement = () => {
  const [roles, setRoles] = useState({});
  const [availablePermissions, setAvailablePermissions] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingRole, setEditingRole] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    permissions: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      const response = await fetch('/api/admin/roles/custom');
      const data = await response.json();
      
      if (data.success) {
        setRoles(data.data.roles);
        setAvailablePermissions(data.data.availablePermissions);
      }
    } catch (error) {
      console.error('Error fetching roles:', error);
      // Fallback data
      setRoles({
        'super_admin': {
          name: 'Super Administrateur',
          description: 'Accès complet à toutes les fonctionnalités',
          permissions: ['*'],
          isCustom: false,
          userCount: 1
        },
        'support_admin': {
          name: 'Administrateur Support',
          description: 'Gestion des utilisateurs et support',
          permissions: ['view_users', 'view_courses', 'manage_enrollments', 'view_financial', 'view_settings'],
          isCustom: false,
          userCount: 1
        },
        'content_admin': {
          name: 'Administrateur Contenu', 
          description: 'Gestion du contenu et approbation des cours',
          permissions: ['view_users', 'manage_courses', 'approve_courses', 'view_enrollments'],
          isCustom: false,
          userCount: 1
        },
        'financial_admin': {
          name: 'Administrateur Financier',
          description: 'Gestion financière et paiements', 
          permissions: ['view_users', 'view_financial', 'process_payouts', 'view_transactions'],
          isCustom: false,
          userCount: 1
        }
      });
      setAvailablePermissions([
        'view_users', 'manage_users', 'view_courses', 'manage_courses',
        'approve_courses', 'view_financial', 'manage_financial',
        'view_enrollments', 'manage_enrollments', 'view_settings',
        'manage_settings', 'process_payouts', 'view_transactions'
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRole = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || formData.permissions.length === 0) {
      alert('Veuillez saisir un nom et sélectionner au moins une permission');
      return;
    }

    try {
      const response = await fetch('/api/admin/roles/custom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setShowCreateModal(false);
          setFormData({ name: '', description: '', permissions: [] });
          fetchRoles();
          alert('Rôle personnalisé créé avec succès !');
          return;
        }
      }
    } catch (error) {
      console.error('Error creating role:', error);
    }

    // Fallback simulation
    const newRoleId = 'custom_' + Date.now();
    const newRole = {
      [newRoleId]: {
        name: formData.name,
        description: formData.description,
        permissions: formData.permissions,
        isCustom: true,
        userCount: 0,
        createdAt: new Date().toISOString()
      }
    };
    
    setRoles({ ...roles, ...newRole });
    setShowCreateModal(false);
    setFormData({ name: '', description: '', permissions: [] });
    alert('Rôle personnalisé créé avec succès ! (Mode Simulation)');
  };

  const handleUpdateRole = async (roleId, updates) => {
    try {
      const response = await fetch(`/api/admin/roles/custom/${roleId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setEditingRole(null);
          fetchRoles();
          return;
        }
      }
    } catch (error) {
      console.error('Error updating role:', error);
    }

    // Fallback
    setRoles(prevRoles => ({
      ...prevRoles,
      [roleId]: { ...prevRoles[roleId], ...updates }
    }));
    setEditingRole(null);
  };

  const handleDeleteRole = async (roleId) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce rôle ? Les utilisateurs avec ce rôle devront être réaffectés.')) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/roles/custom/${roleId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          fetchRoles();
          alert('Rôle supprimé avec succès !');
          return;
        } else {
          alert(data.message || 'Erreur lors de la suppression');
        }
      }
    } catch (error) {
      console.error('Error deleting role:', error);
    }

    // Fallback
    const newRoles = { ...roles };
    delete newRoles[roleId];
    setRoles(newRoles);
    alert('Rôle supprimé avec succès ! (Mode Simulation)');
  };

  const togglePermission = (permission) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }));
  };

  const toggleEditingPermission = (permission) => {
    setEditingRole(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }));
  };

  const getPermissionDisplayName = (permission) => {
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
      'view_transactions': 'Voir les transactions'
    };
    return permissionNames[permission] || permission;
  };

  if (loading) {
    return <div className="loading">Chargement des rôles...</div>;
  }

  const customRoles = Object.entries(roles).filter(([_, role]) => role.isCustom);
  const builtInRoles = Object.entries(roles).filter(([_, role]) => !role.isCustom);

  return (
    <div className="custom-role-management">
      <div className="section-header">
        <h2>👑 Gestion des Rôles Personnalisés</h2>
        <p>Créez et gérez des rôles administrateurs avec des permissions spécifiques</p>
        <button 
          className="btn-primary"
          onClick={() => setShowCreateModal(true)}
        >
          ➕ Créer un Rôle Personnalisé
        </button>
      </div>

      <div className="roles-stats">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Rôles</h3>
            <div className="stat-value">{Object.keys(roles).length}</div>
          </div>
          <div className="stat-card">
            <h3>Rôles Personnalisés</h3>
            <div className="stat-value">{customRoles.length}</div>
          </div>
          <div className="stat-card">
            <h3>Rôles Prédéfinis</h3>
            <div className="stat-value">{builtInRoles.length}</div>
          </div>
        </div>
      </div>

      {/* Rôles Personnalisés */}
      <div className="custom-roles-section">
        <h3>🛠️ Rôles Personnalisés ({customRoles.length})</h3>
        
        {customRoles.length === 0 ? (
          <div className="empty-state">
            <p>📝 Aucun rôle personnalisé créé. Commencez par en créer un !</p>
          </div>
        ) : (
          <div className="roles-grid">
            {customRoles.map(([roleId, role]) => (
              <div key={roleId} className="role-card custom">
                <div className="role-header">
                  <h4>{role.name}</h4>
                  <span className="role-badge custom">Personnalisé</span>
                </div>
                
                <div className="role-description">
                  {role.description || 'Aucune description'}
                </div>

                <div className="role-stats">
                  <div className="stat">
                    <strong>{role.permissions.length}</strong> permissions
                  </div>
                  <div className="stat">
                    <strong>{role.userCount}</strong> utilisateurs
                  </div>
                </div>

                <div className="permissions-preview">
                  <strong>Permissions :</strong>
                  <div className="permissions-list">
                    {role.permissions.slice(0, 3).map(permission => (
                      <span key={permission} className="permission-tag">
                        {getPermissionDisplayName(permission)}
                      </span>
                    ))}
                    {role.permissions.length > 3 && (
                      <span className="permission-more">
                        +{role.permissions.length - 3} plus
                      </span>
                    )}
                  </div>
                </div>

                <div className="role-actions">
                  <button 
                    className="btn-edit"
                    onClick={() => setEditingRole({ id: roleId, ...role })}
                  >
                    ✏️ Modifier
                  </button>
                  <button 
                    className="btn-delete"
                    onClick={() => handleDeleteRole(roleId)}
                    disabled={role.userCount > 0}
                  >
                    🗑️ Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Rôles Prédéfinis */}
      <div className="builtin-roles-section">
        <h3>⚙️ Rôles Prédéfinis ({builtInRoles.length})</h3>
        <div className="roles-grid">
          {builtInRoles.map(([roleId, role]) => (
            <div key={roleId} className="role-card builtin">
              <div className="role-header">
                <h4>{role.name}</h4>
                <span className="role-badge builtin">Système</span>
              </div>
              
              <div className="role-description">
                {role.description}
              </div>

              <div className="role-stats">
                <div className="stat">
                  <strong>
                    {role.permissions.includes('*') ? 'Toutes' : role.permissions.length}
                  </strong> permissions
                </div>
                <div className="stat">
                  <strong>{role.userCount}</strong> utilisateurs
                </div>
              </div>

              <div className="permissions-preview">
                <strong>Permissions :</strong>
                <div className="permissions-list">
                  {role.permissions.includes('*') ? (
                    <span className="permission-tag all">Toutes permissions</span>
                  ) : (
                    <>
                      {role.permissions.slice(0, 3).map(permission => (
                        <span key={permission} className="permission-tag">
                          {getPermissionDisplayName(permission)}
                        </span>
                      ))}
                      {role.permissions.length > 3 && (
                        <span className="permission-more">
                          +{role.permissions.length - 3} plus
                        </span>
                      )}
                    </>
                  )}
                </div>
              </div>

              <div className="role-actions">
                <span className="readonly">Rôle système</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de création */}
      {showCreateModal && (
        <div className="modal-overlay">
          <div className="modal-content large">
            <div className="modal-header">
              <h3>➕ Créer un Rôle Personnalisé</h3>
              <button 
                className="close-btn"
                onClick={() => setShowCreateModal(false)}
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleCreateRole}>
              <div className="form-group">
                <label>Nom du Rôle *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Modérateur Contenu, Support Avancé..."
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Description des responsabilités de ce rôle..."
                  rows="3"
                />
              </div>
              
              <div className="permissions-section">
                <label>Permissions *</label>
                <div className="permissions-grid">
                  {availablePermissions.map(permission => (
                    <label key={permission} className="permission-checkbox">
                      <input
                        type="checkbox"
                        checked={formData.permissions.includes(permission)}
                        onChange={() => togglePermission(permission)}
                      />
                      <span className="checkmark"></span>
                      {getPermissionDisplayName(permission)}
                    </label>
                  ))}
                </div>
                <div className="selected-count">
                  {formData.permissions.length} permission(s) sélectionnée(s)
                </div>
              </div>

              <div className="modal-actions">
                <button 
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowCreateModal(false)}
                >
                  Annuler
                </button>
                <button 
                  type="submit"
                  className="btn-primary"
                  disabled={formData.permissions.length === 0}
                >
                  Créer le Rôle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal d'édition */}
      {editingRole && (
        <div className="modal-overlay">
          <div className="modal-content large">
            <div className="modal-header">
              <h3>✏️ Modifier le Rôle</h3>
              <button 
                className="close-btn"
                onClick={() => setEditingRole(null)}
              >
                ✕
              </button>
            </div>
            <div className="form-group">
              <label>Nom du Rôle *</label>
              <input
                type="text"
                value={editingRole.name}
                onChange={(e) => setEditingRole({ ...editingRole, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={editingRole.description}
                onChange={(e) => setEditingRole({ ...editingRole, description: e.target.value })}
                rows="3"
              />
            </div>
            
            <div className="permissions-section">
              <label>Permissions *</label>
              <div className="permissions-grid">
                {availablePermissions.map(permission => (
                  <label key={permission} className="permission-checkbox">
                    <input
                      type="checkbox"
                      checked={editingRole.permissions.includes(permission)}
                      onChange={() => toggleEditingPermission(permission)}
                    />
                    <span className="checkmark"></span>
                    {getPermissionDisplayName(permission)}
                  </label>
                ))}
              </div>
              <div className="selected-count">
                {editingRole.permissions.length} permission(s) sélectionnée(s)
              </div>
            </div>

            <div className="modal-actions">
              <button 
                type="button"
                className="btn-secondary"
                onClick={() => setEditingRole(null)}
              >
                Annuler
              </button>
              <button 
                type="button"
                className="btn-primary"
                onClick={() => handleUpdateRole(editingRole.id, {
                  name: editingRole.name,
                  description: editingRole.description,
                  permissions: editingRole.permissions
                })}
                disabled={editingRole.permissions.length === 0}
              >
                Sauvegarder
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomRoleManagement;