// frontend/src/components/instructor/course-builder/CourseStructure.jsx
import React from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Plus, GripVertical, Trash2 } from 'lucide-react';
import { useCourseStructure } from './hooks/useCourseStructure';

const CourseStructure = ({ courseData, setCourseData, onBack, onContinue }) => {
  const {
    modules,
    addModule,
    addLesson,
    updateModuleTitle,
    updateLessonTitle,
    removeModule,
    removeLesson,
    reorderModules,
    reorderLessons
  } = useCourseStructure(courseData.modules || []);

  const onDragEnd = (result) => {
    const { source, destination, type } = result;

    if (!destination) return;
    if (source.index === destination.index && source.droppableId === destination.droppableId) return;

    if (type === 'module') {
      reorderModules(source.index, destination.index);
    } else {
      // Pour les leçons
      if (source.droppableId === destination.droppableId) {
        reorderLessons(source.droppableId, source.index, destination.index);
      }
    }
  };

  const handleContinue = () => {
    setCourseData(prev => ({ ...prev, modules }));
    onContinue();
  };

  return (
    <div className="p-6">
      <h3 className="text-xl font-bold mb-4">Structure du cours</h3>
      
      <button 
        onClick={addModule}
        className="bg-blue-500 text-white px-4 py-2 rounded flex items-center gap-2 mb-4"
      >
        <Plus size={16} />
        Ajouter un Module
      </button>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="modules" type="module">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="space-y-4"
            >
              {modules.map((module, index) => (
                <Draggable key={module.id} draggableId={module.id} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className="border border-gray-300 rounded-lg p-4 bg-white shadow-sm"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div {...provided.dragHandleProps} className="cursor-grab">
                          <GripVertical size={18} className="text-gray-500" />
                        </div>
                        <input
                          value={module.title}
                          onChange={(e) => updateModuleTitle(module.id, e.target.value)}
                          className="flex-1 border border-gray-300 p-2 rounded text-lg font-medium"
                          placeholder="Titre du module"
                        />
                        <button 
                          onClick={() => addLesson(module.id)}
                          className="bg-green-500 text-white px-3 py-1 rounded flex items-center gap-1 text-sm"
                        >
                          <Plus size={14} />
                          Leçon
                        </button>
                        <button 
                          onClick={() => removeModule(module.id)}
                          className="bg-red-500 text-white p-2 rounded"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      
                      {/* Leçons du module */}
                      <Droppable droppableId={module.id} type="lesson">
                        {(provided) => (
                          <div
                            {...provided.droppableProps}
                            ref={provided.innerRef}
                            className="ml-8 space-y-2"
                          >
                            {module.lessons.map((lesson, lessonIndex) => (
                              <Draggable key={lesson.id} draggableId={lesson.id} index={lessonIndex}>
                                {(provided) => (
                                  <div
                                    ref={provided.innerRef}
                                    {...provided.draggableProps}
                                    className="flex items-center gap-3 p-3 border border-gray-200 rounded bg-gray-50"
                                  >
                                    <div {...provided.dragHandleProps} className="cursor-grab">
                                      <GripVertical size={16} className="text-gray-500" />
                                    </div>
                                    <input
                                      value={lesson.title}
                                      onChange={(e) => updateLessonTitle(module.id, lesson.id, e.target.value)}
                                      className="flex-1 border border-gray-300 p-2 rounded text-sm"
                                      placeholder="Titre de la leçon"
                                    />
                                    <button 
                                      onClick={() => removeLesson(module.id, lesson.id)}
                                      className="bg-red-500 text-white p-1 rounded"
                                    >
                                      <Trash2 size={14} />
                                    </button>
                                  </div>
                                )}
                              </Draggable>
                            ))}
                            {provided.placeholder}
                          </div>
                        )}
                      </Droppable>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <div className="flex justify-between mt-8 pt-4 border-t border-gray-300">
        <button 
          onClick={onBack}
          className="bg-gray-500 text-white px-6 py-2 rounded"
        >
          Retour
        </button>
        <button 
          onClick={handleContinue}
          className="bg-blue-500 text-white px-6 py-2 rounded"
        >
          Continuer
        </button>
      </div>
    </div>
  );
};

export default CourseStructure; 
