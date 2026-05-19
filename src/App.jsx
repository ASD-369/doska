import React, { useState, useEffect } from 'react';
import Board from './components/Board';
import SearchBar from './components/SearchBar';
import './App.css';

const INITIAL_COLUMNS = {
  backlog: { id: 'backlog', title: 'Backlog', tasks: [] },
  ready: { id: 'ready', title: 'Ready', tasks: [] },
  inProgress: { id: 'inProgress', title: 'In Progress', tasks: [] },
  finished: { id: 'finished', title: 'Finished', tasks: [] }
};

function App() {
  const [columns, setColumns] = useState(() => {
    try {
      const saved = localStorage.getItem('kanbanColumns');
      return saved ? JSON.parse(saved) : INITIAL_COLUMNS;
    } catch {
      return INITIAL_COLUMNS;
    }
  });
  
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('kanbanColumns', JSON.stringify(columns));
  }, [columns]);

  const addTask = (columnId, task) => {
    setColumns(prev => ({
      ...prev,
      [columnId]: {
        ...prev[columnId],
        tasks: [...prev[columnId].tasks, {
          id: Date.now().toString(),
          title: task.title,
          description: task.description
        }]
      }
    }));
  };

  const deleteTask = (taskId) => {
    setColumns(prev => {
      const newColumns = {};
      Object.keys(prev).forEach(colId => {
        newColumns[colId] = {
          ...prev[colId],
          tasks: prev[colId].tasks.filter(task => task.id !== taskId)
        };
      });
      return newColumns;
    });
  };

  const moveTask = (taskId, fromCol, toCol) => {
    if (fromCol === toCol) return;

    setColumns(prev => {
      const task = prev[fromCol].tasks.find(t => t.id === taskId);
      if (!task) return prev;

      return {
        ...prev,
        [fromCol]: {
          ...prev[fromCol],
          tasks: prev[fromCol].tasks.filter(t => t.id !== taskId)
        },
        [toCol]: {
          ...prev[toCol],
          tasks: [...prev[toCol].tasks, task]
        }
      };
    });
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Канбан-доска</h1>
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </header>
      
      <Board
        columns={columns}
        onAddTask={addTask}
        onDeleteTask={deleteTask}
        onMoveTask={moveTask}
        searchQuery={searchQuery}
      />
    </div>
  );
}

export default App;