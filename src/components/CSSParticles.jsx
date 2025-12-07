import React, { useState, useEffect } from 'react';

export default function CSSParticles() {
  const [particles, setParticles] = useState([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Generate particles
    const newParticles = Array.from({ length: 150 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 30 + 15,
      delay: Math.random() * 10
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 overflow-visible pointer-events-none" style={{ zIndex: 1 }}>
      {/* Debug indicator */}
      <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs font-mono pointer-events-auto z-50">
        PARTICLES: {particles.length}
      </div>
      
      {/* Test particle - always visible */}
      <div
        className="absolute rounded-full bg-red-500"
        style={{
          left: '50%',
          top: '50%',
          width: '20px',
          height: '20px',
          transform: 'translate(-50%, -50%)'
        }}
      />
      
      {particles.map((particle) => {
        // Calculate distance from mouse
        const dx = particle.x - mousePos.x;
        const dy = particle.y - mousePos.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 20;
        
        // Calculate push effect
        let translateX = 0;
        let translateY = 0;
        if (distance < maxDistance && distance > 0) {
          const force = (maxDistance - distance) / maxDistance;
          translateX = (dx / distance) * force * 50;
          translateY = (dy / distance) * force * 50;
        }

        return (
          <div
            key={particle.id}
            className="absolute rounded-full bg-black"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: 0.6,
              transform: `translate(${translateX}px, ${translateY}px)`,
              animation: `float ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`,
              boxShadow: '0 0 3px rgba(0,0,0,0.5)'
            }}
          />
        );
      })}
      
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(10px, -10px);
          }
          50% {
            transform: translate(-5px, 5px);
          }
          75% {
            transform: translate(-10px, -5px);
          }
        }
      `}</style>
    </div>
  );
}
