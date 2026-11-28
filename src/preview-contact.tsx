// Dev-only harness: renders the Contact section on its own for review.
import { createRoot } from 'react-dom/client';
import Contact from './components/Contact';
import './index.css';

createRoot(document.getElementById('root')!).render(<Contact />);
