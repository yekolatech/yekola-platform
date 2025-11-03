// frontend/src/components/instructor/InstructorCourses.jsx
import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, BarChart3, Eye } from 'lucide-react';
import CourseCreationModal from './CourseCreationModal';

const InstructorCourses = () => {
  const [courses, setCourses] = useState([]);
  const [filter, setFilter] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const statusLabels = {
    draft: { label: 'Brouillon', color: 'bg-gray-500' },
    review: { label: 'En révision', color: 'bg-yellow-500' },
    published: { label: 'Publié', color: 'bg-green-500' },
    archived: { label: 'Archivé', color: 'bg-red-500' }
  };

  const fetchCourses = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/instructor/courses', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setCourses(data);
    } catch (error) {
      console.error('Erreur chargement cours:', error);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter(course => 
    filter === 'all' || course.status === filter
  );

  return (
    <div className="instructor-courses">
      <div className="page-header">
        <h2>Mes Cours</h2>
        <button 
          className="btn-primary flex items-center gap-2"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus size={20} />
          Créer un nouveau cours
        </button>
      </div>

      {/* Filtres */}
      <div className="filters-section">
        <div className="filter-buttons">
          {Object.entries(statusLabels).map(([key, { label }]) => (
            <button
              key={key}
              className={`filter-btn ${filter === key ? 'active' : ''}`}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Liste des cours */}
      <div className="courses-grid">
        {filteredCourses.map(course => (
          <div key={course._id} className="course-card">
            <div className="course-header">
              <span className={`status-badge ${statusLabels[course.status].color}`}>
                {statusLabels[course.status].label}
              </span>
              <div className="course-actions">
                <button title="Modifier">
                  <Edit size={16} />
                </button>
                <button title="Statistiques">
                  <BarChart3 size={16} />
                </button>
                <button title="Prévisualiser">
                  <Eye size={16} />
                </button>
                <button title="Supprimer" className="text-red-600">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            
            <img 
              src={course.thumbnail || '/default-course.jpg'} 
              alt={course.title}
              className="course-thumbnail"
            />
            
            <h3 className="course-title">{course.title}</h3>
            <p className="course-description">{course.shortDescription}</p>
            
            <div className="course-meta">
              <span>📚 {course.modulesCount} modules</span>
              <span>👥 {course.enrollmentsCount} étudiants</span>
              <span>⭐ {course.rating || 'N/A'}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal création cours */}
      {showCreateModal && (
        <CourseCreationModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  );
};

export default InstructorCourses;