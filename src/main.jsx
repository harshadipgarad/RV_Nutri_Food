import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './backgrounds.css'; // keep after App so it overrides site.css

createRoot(document.getElementById('root')).render(<App />);
