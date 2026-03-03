import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Heart } from "lucide-react";
import "./App.css";

function App() {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isAccepted, setIsAccepted] = useState(false);
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [noClickCount, setNoClickCount] = useState(0);

  const moveNoButton = () => {
    // Current position or center if not moved yet
    const currentX = noButtonPosition.x || window.innerWidth / 2;
    const currentY = noButtonPosition.y || window.innerHeight / 2;

    const angle = Math.random() * Math.PI * 2;
    const distance = 100; // Fixed 100px jump

    let newX = currentX + Math.cos(angle) * distance;
    let newY = currentY + Math.sin(angle) * distance;

    // Viewport safety clamping (higher margin to be safe)
    const margin = 100;
    newX = Math.max(margin, Math.min(newX, window.innerWidth - (margin + 120)));
    newY = Math.max(margin, Math.min(newY, window.innerHeight - (margin + 50)));

    setNoButtonPosition({ x: newX, y: newY });
    // Make the yes button slightly bigger each time they try to click no
    setYesButtonSize((prev) => Math.min(prev + 0.15, 3));
    // Increment the click counter
    setNoClickCount((prev) => prev + 1);
  };

  const handleYesClick = () => {
    setIsAccepted(true);
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  };

  if (isAccepted) {
    return (
      <div className="proposal-container accepted">
        <div className="celebration-content">
          <div className="heart-circle">
            <Heart size={80} fill="#ff4d6d" color="#ff4d6d" className="pulse" />
          </div>
          <h1 className="main-text animate-pop">
            Yay! See you at the wedding hall! ❤️
          </h1>
          <p className=" animate-pop">
            You've made me the happiest person alive.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="proposal-container">
      <div className="overlay"></div>
      <div className="glass-card">
        <div className="content-wrapper">
          <Heart
            size={48}
            className="floating-heart-top"
            fill="#ff4d6d"
            color="#ff4d6d"
          />
          <h1 className="main-text">Please marry me?</h1>
          <p className="subtitle">Please ma Jodha begum</p>

          <div className="button-group">
            <button
              className="yes-button"
              style={{ transform: `scale(${yesButtonSize})` }}
              onClick={handleYesClick}
            >
              Yes
            </button>

            <button
              className={noClickCount >= 5 ? "yes-button" : "no-button"}
              onClick={noClickCount >= 5 ? handleYesClick : moveNoButton}
              style={
                noButtonPosition.x === 0
                  ? {}
                  : {
                      position: "fixed",
                      left: `${noButtonPosition.x}px`,
                      top: `${noButtonPosition.y}px`,
                      zIndex: 1000,
                      transition: "all 0.1s ease-out",
                    }
              }
            >
              {noClickCount >= 5 ? "Yes" : "No"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
