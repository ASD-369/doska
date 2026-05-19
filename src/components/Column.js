import React from 'react';
import TaskCard from './TaskCard';
import AddTaskForm from './AddTaskForm';

const Column = ({ 
  column, 
  isBacklog, 
  onAddTask, 
  onDeleteTask, 
  onMoveTask,
  getNextColumn,
  getPrevColumn,
  searchQuery 
}) => {
  const filteredTasks = column.tasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const taskCount = column.tasks.length;

  return (
    <div className="column">
      <div className="column-header">
        <h2 className="column-title">
          {column.title} ({taskCount})
        </h2>
      </div>
      
      {isBacklog && (
        <AddTaskForm onAdd={(task) => onAddTask(column.id, task)} />
      )}
      
      <div className="tasks-container">
        {filteredTasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={onDeleteTask}
            onMoveForward={() => {
              const nextCol = getNextColumn(column.id);
              if (nextCol) onMoveTask(task.id, column.id, nextCol);
            }}
            onMoveBackward={() => {
              const prevCol = getPrevColumn(column.id);
              if (prevCol) onMoveTask(task.id, column.id, prevCol);
            }}
            canMoveForward={!!getNextColumn(column.id)}
            canMoveBackward={!!getPrevColumn(column.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Column;