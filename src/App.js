import logo from './logo.svg';
import './App.css';
import React from 'react';
import BoxList from './BoxList.js'
import TodoList from './TodoList.js';

function App() {
  return (
    <div className="App">
      <BoxList />
      <TodoList />
    </div>
  );
}

export default App;
