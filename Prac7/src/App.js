import React, { useState } from 'react';
import "./App.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faHome, faInfoCircle, faEnvelope, faXmark} from '@fortawesome/free-solid-svg-icons';


function App() {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen(o => !o);

  return (
    <div className="app-container">
      <button className="menu-btn" onClick={toggle}>
        <FontAwesomeIcon icon={isOpen ? faXmark : faBars} size="lg" />
      </button>

      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <a href='./home' className="nav-btn"><FontAwesomeIcon icon={faHome} /> Home</a>
        <a href='./about' className="nav-btn"><FontAwesomeIcon icon={faInfoCircle} /> About</a>
        <a href='./contact' className="nav-btn"><FontAwesomeIcon icon={faEnvelope} /> Contact</a>
      </div>

      <div className="content">
        <h1>Welcome to My Website</h1>
        <p>This is the main content of the webpage.</p>
      </div>
    </div>
  );
}

export default App;