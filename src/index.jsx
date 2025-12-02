import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/style.css'; // our global CSS (copy your uploaded css here)

const root = createRoot(document.getElementById('root'));
root.render(<App />);
