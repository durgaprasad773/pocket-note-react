import React from 'react';
import './WelcomeScreen.css';
import { MdLock } from 'react-icons/md';

function WelcomeScreen() {
  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <img 
          src={require('../../assets/image-removebg-preview 1.png')} 
          alt="Pocket Notes" 
          className="welcome-image"
        />
        <h1>Pocket Notes</h1>
        <p>
          Send and receive messages without keeping your phone online.<br />
          Use Pocket Notes on up to 4 linked devices and 1 mobile phone
        </p>
        <div className="encryption-badge">
          <MdLock /> end-to-end encrypted
        </div>
      </div>
    </div>
  );
}

export default WelcomeScreen;
