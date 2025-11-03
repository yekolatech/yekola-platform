// frontend/src/components/instructor/course-builder/hooks/useCourseStructure.js
import { useState } from 'react';

export const useCourseStructure = (initialModules = []) => {
  const [modules, setModules] = useState(initialModules);

  const addModule = () => {
    const newModule = {
      id: `module-${Date.now()}`,
      title: 'Nouveau Module',
      order: modules.length,
      lessons: []
    };
    setModules(prev => [...prev, newModule]);
  };

  const addLesson = (moduleId) => {
    const newLesson = {
      id: `lesson-${Date.now()}`,
      title: 'Nouvelle Leçon',
      type: 'video',
      order: modules.find(m => m.id === moduleId)?.lessons.length || 0
    };

    setModules(prev => 
      prev.map(module =>
        module.id === moduleId
          ? { ...module, lessons: [...module.lessons, newLesson] }
          : module
      )
    );
  };

  const updateModuleTitle = (moduleId, newTitle) => {
    setModules(prev =>
      prev.map(module =>
        module.id === moduleId ? { ...module, title: newTitle } : module
      )
    );
  };

  const updateLessonTitle = (moduleId, lessonId, newTitle) => {
    setModules(prev =>
      prev.map(module =>
        module.id === moduleId
          ? {
              ...module,
              lessons: module.lessons.map(lesson =>
                lesson.id === lessonId ? { ...lesson, title: newTitle } : lesson
              )
            }
          : module
      )
    );
  };

  const removeModule = (moduleId) => {
    setModules(prev => prev.filter(module => module.id !== moduleId));
  };

  const removeLesson = (moduleId, lessonId) => {
    setModules(prev =>
      prev.map(module =>
        module.id === moduleId
          ? {
              ...module,
              lessons: module.lessons.filter(lesson => lesson.id !== lessonId)
            }
          : module
      )
    );
  };

  const reorderModules = (sourceIndex, destinationIndex) => {
    setModules(prev => {
      const reordered = [...prev];
      const [moved] = reordered.splice(sourceIndex, 1);
      reordered.splice(destinationIndex, 0, moved);
      
      return reordered.map((module, index) => ({
        ...module,
        order: index
      }));
    });
  };

  const reorderLessons = (moduleId, sourceIndex, destinationIndex) => {
    setModules(prev =>
      prev.map(module => {
        if (module.id !== moduleId) return module;

        const reorderedLessons = [...module.lessons];
        const [moved] = reorderedLessons.splice(sourceIndex, 1);
        reorderedLessons.splice(destinationIndex, 0, moved);

        return {
          ...module,
          lessons: reorderedLessons.map((lesson, index) => ({
            ...lesson,
            order: index
          }))
        };
      })
    );
  };

  return {
    modules,
    addModule,
    addLesson,
    updateModuleTitle,
    updateLessonTitle,
    removeModule,
    removeLesson,
    reorderModules,
    reorderLessons
  };
}; 
