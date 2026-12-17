import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { MAINTENANCE, MaintenancePage } from './maintenance';

if (MAINTENANCE) {
  document.title = '503 Service Unavailable';
  document.body.className = '';
  document.body.style.background = '#000';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#000000');
}

const root = document.getElementById('root');

if (root) {
  // Use createRoot with automatic batching for better performance
  ReactDOM.createRoot(root).render(
    MAINTENANCE ? (
      <MaintenancePage />
    ) : (
      <React.StrictMode>
        <App />
      </React.StrictMode>
    )
  );
}