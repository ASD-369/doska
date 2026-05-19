import React from 'react';
import Column from './Column';

const Board = ({ columns, onAddTask, onDeleteTask, onMoveTask, searchQuery }) => {
  const columnIds = ['backlog', 'ready', 'inProgress', 'finished'];

  const getNextColumn = (currentColumnId) => {
    const currentIndex = columnIds.indexOf(currentColumnId);
    return currentIndex < columnIds.length - 1 ? columnIds[currentIndex + 1] : null;
  };

  const getPrevColumn = (currentColumnId) => {
    const currentIndex = columnIds.indexOf(currentColumnId);
    return currentIndex > 0 ? columnIds[currentIndex - 1] : null;
  };

  return (
    <div className="board">
      {columnIds.map(columnId => (
        <Column
          key={columnId}
          column={columns[columnId]}
          isBacklog={columnId === 'backlog'}
          onAddTask={onAddTask}
          onDeleteTask={onDeleteTask}
          onMoveTask={onMoveTask}
          getNextColumn={getNextColumn}
          getPrevColumn={getPrevColumn}
          searchQuery={searchQuery}
        />
      ))}
    </div>
  );
};

export default Board;