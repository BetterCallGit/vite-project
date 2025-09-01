import React, { useState, useEffect } from 'react';

const FloatingHearts = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const createHeart = () => {
      const heart = {
        id: Math.random(),
        left: Math.random() * 100,
        animationDuration: Math.random() * 3 + 2,
        opacity: Math.random() * 0.5 + 0.3,
        size: Math.random() * 20 + 15
      };
      return heart;
    };

    const interval = setInterval(() => {
      setHearts(prev => [...prev.slice(-10), createHeart()]);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
        {hearts.map(heart => (
          <div
            key={heart.id}
            className="absolute text-pink-400"
            style={{
              left: `${heart.left}%`,
              bottom: '-50px',
              opacity: heart.opacity,
              fontSize: `${heart.size}px`,
              animation: `float-up ${heart.animationDuration}s ease-out forwards`
            }}
          >
            ♥
          </div>
        ))}
      </div>
      <style>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) rotate(0deg);
            bottom: -50px;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            bottom: 100vh;
          }
        }
      `}</style>
    </>
  );
};

export default FloatingHearts;