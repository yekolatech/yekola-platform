// frontend/src/components/instructor/CourseCreationModal.jsx
import React, { useState } from 'react';
import { X, ArrowRight, ArrowLeft } from 'lucide-react';
import CourseStructure from './course-builder/CourseStructure';

const CourseCreationModal = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [courseData, setCourseData] = useState({
    title: '',
    shortDescription: '',
    category: '',
    modules: []
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* En-tête */}
        <div className="flex justify-between items-center p-6 border-b border-gray-300">
          <h2 className="text-2xl font-bold">Créer un nouveau cours</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        {/* Indicateur d'étapes */}
        <div className="flex justify-center p-4 border-b border-gray-300">
          <div className="flex gap-8">
            <div className={`flex flex-col items-center ${currentStep >= 1 ? 'text-blue-500' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 1 ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>
                1
              </div>
              <span className="text-sm mt-1">Informations</span>
            </div>
            <div className={`flex flex-col items-center ${currentStep >= 2 ? 'text-blue-500' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 2 ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>
                2
              </div>
              <span className="text-sm mt-1">Structure</span>
            </div>
            <div className={`flex flex-col items-center ${currentStep >= 3 ? 'text-blue-500' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${currentStep >= 3 ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>
                3
              </div>
              <span className="text-sm mt-1">Paramètres</span>
            </div>
          </div>
        </div>

        {/* Contenu des étapes */}
        <div className="p-6">
          {currentStep === 1 && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Informations générales</h3>
              <div>
                <label className="block text-sm font-medium mb-2">Titre du cours *</label>
                <input
                  type="text"
                  value={courseData.title}
                  onChange={(e) => setCourseData({...courseData, title: e.target.value})}
                  className="w-full border border-gray-300 p-3 rounded"
                  placeholder="Ex: Apprendre React JS from scratch"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Description courte</label>
                <textarea
                  value={courseData.shortDescription}
                  onChange={(e) => setCourseData({...courseData, shortDescription: e.target.value})}
                  className="w-full border border-gray-300 p-3 rounded"
                  rows="3"
                  placeholder="Résumé court visible sur la page d'accueil"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Catégorie</label>
                <select
                  value={courseData.category}
                  onChange={(e) => setCourseData({...courseData, category: e.target.value})}
                  className="w-full border border-gray-300 p-3 rounded"
                >
                  <option value="">Sélectionnez une catégorie</option>
                  <option value="tech">Technologie</option>
                  <option value="business">Business</option>
                  <option value="design">Design</option>
                </select>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={() => setCurrentStep(2)}
                  disabled={!courseData.title}
                  className={`flex items-center gap-2 px-6 py-2 rounded ${courseData.title ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
                >
                  Continuer
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <CourseStructure 
              courseData={courseData}
              setCourseData={setCourseData}
              onBack={() => setCurrentStep(1)}
              onContinue={() => setCurrentStep(3)}
            />
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Paramètres avancés</h3>
              <p>Paramètres à implémenter...</p>
              <div className="flex justify-between">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="flex items-center gap-2 bg-gray-500 text-white px-6 py-2 rounded"
                >
                  <ArrowLeft size={16} />
                  Retour
                </button>
                <button
                  onClick={onClose}
                  className="bg-green-500 text-white px-6 py-2 rounded"
                >
                  Publier le cours
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCreationModal; 
