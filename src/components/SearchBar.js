import React from 'react';

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="search-bar">
      <input
        className="search-input"
        type="text"
        placeholder="Поиск задач..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button 
          className="btn-clear"
          onClick={() => onChange('')}
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;