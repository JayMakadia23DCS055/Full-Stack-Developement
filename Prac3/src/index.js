import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';           // ✅ App.js must be in same folder
import './index.css';              // Optional

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
