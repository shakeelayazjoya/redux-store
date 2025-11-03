import React from 'react';
import Counter from './components/Counter';
import './App.css';
import User from './components/user/User';

function App() {
  return (
    <div className="App">
      <Counter />
      <User />
    </div>
  );
}

export default App;