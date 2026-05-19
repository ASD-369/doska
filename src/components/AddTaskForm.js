import React, { useState } from 'react';

const AddTaskForm = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (title.trim().length < 3) {
      alert('Название задачи должно быть минимум 3 символа');
      return;
    }

    onAdd({
      title: title.trim(),
      description: description.trim()
    });
    
    setTitle('');
    setDescription('');
  };

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        className="form-input"
        type="text"
        placeholder="Название задачи (мин. 3 символа)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      
      <textarea
        className="form-textarea"
        placeholder="Описание (необязательно)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows="2"
      />
      
      <button type="submit" className="btn btn-primary">
        + Добавить
      </button>
    </form>
  );
};

export default AddTaskForm;