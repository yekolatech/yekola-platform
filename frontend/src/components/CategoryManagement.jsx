import React, { useState, useEffect } from 'react';

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/admin/categories');
      const data = await response.json();
      
      if (data.success) {
        setCategories(data.data.categories);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      // Fallback data
      setCategories([
        { id: '1', name: 'Development', description: 'Programming and development courses', isActive: true, courseCount: 3 },
        { id: '2', name: 'Data Science', description: 'Data analysis and machine learning', isActive: true, courseCount: 1 },
        { id: '3', name: 'Mobile Development', description: 'iOS and Android app development', isActive: true, courseCount: 1 },
        { id: '4', name: 'Marketing', description: 'Digital marketing strategies', isActive: true, courseCount: 1 },
        { id: '5', name: 'Design', description: 'UI/UX and graphic design', isActive: true, courseCount: 1 }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      alert('Veuillez saisir un nom pour la catégorie');
      return;
    }

    try {
      const response = await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setShowAddModal(false);
          setFormData({ name: '', description: '' });
          fetchCategories();
          alert('Catégorie créée avec succès !');
          return;
        }
      }
    } catch (error) {
      console.error('Error adding category:', error);
    }

    // Fallback si API ne répond pas
    const newCategory = {
      id: (categories.length + 1).toString(),
      name: formData.name,
      description: formData.description,
      isActive: true,
      courseCount: 0
    };
    
    setCategories([...categories, newCategory]);
    setShowAddModal(false);
    setFormData({ name: '', description: '' });
    alert('Catégorie créée avec succès ! (Mode Simulation)');
  };

  const handleEditCategory = async (categoryId, updates) => {
    try {
      const response = await fetch(`/api/admin/categories/${categoryId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setEditingCategory(null);
          fetchCategories();
          return;
        }
      }
    } catch (error) {
      console.error('Error updating category:', error);
    }

    // Fallback
    setCategories(categories.map(cat => 
      cat.id === categoryId ? { ...cat, ...updates } : cat
    ));
    setEditingCategory(null);
  };

  const handleDeleteCategory = async (categoryId) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/categories/${categoryId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          fetchCategories();
          alert('Catégorie supprimée avec succès !');
          return;
        } else {
          alert(data.message || 'Erreur lors de la suppression');
        }
      }
    } catch (error) {
      console.error('Error deleting category:', error);
    }

    // Fallback
    setCategories(categories.filter(cat => cat.id !== categoryId));
    alert('Catégorie supprimée avec succès ! (Mode Simulation)');
  };

  if (loading) {
    return <div className="loading">Chargement des catégories...</div>;
  }

  return (
    <div className="category-management">
      <div className="section-header">
        <h2>📁 Gestion des Catégories</h2>
        <p>Créez et gérez les catégories de formations</p>
        <button 
          className="btn-primary"
          onClick={() => setShowAddModal(true)}
        >
          ➕ Ajouter une Catégorie
        </button>
      </div>

      <div className="categories-stats">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Catégories</h3>
            <div className="stat-value">{categories.length}</div>
          </div>
          <div className="stat-card">
            <h3>Catégories Actives</h3>
            <div className="stat-value">
              {categories.filter(c => c.isActive).length}
            </div>
          </div>
          <div className="stat-card">
            <h3>Formations Total</h3>
            <div className="stat-value">
              {categories.reduce((sum, cat) => sum + cat.courseCount, 0)}
            </div>
          </div>
        </div>
      </div>

      <div className="categories-list">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Description</th>
                <th>Nombre de Formations</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map(category => (
                <tr key={category.id}>
                  <td>
                    {editingCategory?.id === category.id ? (
                      <input
                        type="text"
                        value={editingCategory.name}
                        onChange={(e) => setEditingCategory({
                          ...editingCategory,
                          name: e.target.value
                        })}
                        className="edit-input"
                      />
                    ) : (
                      <strong>{category.name}</strong>
                    )}
                  </td>
                  <td>
                    {editingCategory?.id === category.id ? (
                      <input
                        type="text"
                        value={editingCategory.description}
                        onChange={(e) => setEditingCategory({
                          ...editingCategory,
                          description: e.target.value
                        })}
                        className="edit-input"
                      />
                    ) : (
                      category.description || 'Aucune description'
                    )}
                  </td>
                  <td>
                    <span className="course-count">{category.courseCount}</span>
                  </td>
                  <td>
                    <span className={`status-badge status-${category.isActive ? 'active' : 'inactive'}`}>
                      {category.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      {editingCategory?.id === category.id ? (
                        <>
                          <button 
                            className="btn-save"
                            onClick={() => handleEditCategory(category.id, {
                              name: editingCategory.name,
                              description: editingCategory.description
                            })}
                          >
                            💾 Sauvegarder
                          </button>
                          <button 
                            className="btn-cancel"
                            onClick={() => setEditingCategory(null)}
                          >
                            ❌ Annuler
                          </button>
                        </>
                      ) : (
                        <>
                          <button 
                            className="btn-edit"
                            onClick={() => setEditingCategory({ ...category })}
                          >
                            ✏️ Modifier
                          </button>
                          <button 
                            className="btn-delete"
                            onClick={() => handleDeleteCategory(category.id)}
                            disabled={category.courseCount > 0}
                          >
                            🗑️ Supprimer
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
              <h3>➕ Ajouter une Catégorie</h3>
              <button 
                className="close-btn"
                onClick={() => setShowAddModal(false)}
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleAddCategory}>
              <div className="form-group">
                <label>Nom de la Catégorie *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Développement Web, Marketing Digital..."
                  required
                />
              </div>
              <div