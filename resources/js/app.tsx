import '../css/app.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import Home from './pages/Home/Index';
import { initializeTheme } from './hooks/use-appearance';

const container = document.getElementById('app');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <Home />
    </React.StrictMode>
  );
}

// This will set light / dark mode on load...
initializeTheme();
