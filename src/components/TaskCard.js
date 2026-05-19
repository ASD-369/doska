import React from 'react';

const TaskCard = ({ 
  task,
  onDelete, 
  onMoveForward, 
  onMoveBackward,
  canMoveForward,
  canMoveBackward 
}) => {
  const handleDelete = () => {
    if (window.confirm('Удалить задачу "' + task.title + '"?')) {
      onDelete(task.id);
    }
  };

  return (
    <div className="task-card">
      <div className="task-content">
        <div className="task-title">{task.title}</div>
        {task.description && (
          <div className="task-description">{task.description}</div>
        )}
      </div>
      
      <div className="task-actions">
        <button
          className="btn btn-danger"
          onClick={handleDelete}
        >
          Удалить
        </button>
        
        <div className="move-buttons">
          {canMoveBackward && (
            <button
              className="btn btn-move"
              onClick={onMoveBackward}
            >
              ← Назад
            </button>
          )}
          
          {canMoveForward && (
            <button
              className="btn btn-move"
              onClick={onMoveForward}
            >
              Вперед →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;