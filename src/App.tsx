import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Github, Linkedin, Mail } from 'lucide-react';
import Home from './pages/Home';
import ToolDetail from './pages/ToolDetail';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tool/:id" element={<ToolDetail />} />
        </Routes>

        <footer>
          <div className="footer-content">
            <div className="footer-section">
              <h4>À propos</h4>
              <p>AI Directory est votre compagnon pour naviguer dans l'écosystème IA en constante évolution.</p>
            </div>
            <div className="footer-section">
              <h4>Contact</h4>
              <div className="social-links">
                <a href="https://github.com/saiiimiiir" target="_blank" rel="noreferrer"><Github size={20} /></a>
                <a href="https://www.linkedin.com/in/saimir-djoumoi-86a458b1/" target="_blank" rel="noreferrer"><Linkedin size={20} /></a>
                <a href="mailto:contact@saimirdjoumoi.fr"><Mail size={20} /></a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Monsieur. Tous droits réservés.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
