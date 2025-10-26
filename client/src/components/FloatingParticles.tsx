import { useEffect, useState } from 'react';
import floatingImage from '@assets/10ef3242b5542912da8dc80372b87dd4_1761504909985.jpg';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  rotation: number;
}

export function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const parts: Particle[] = [];
    const count = 5;

    for (let i = 0; i < count; i++) {
      parts.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 80 + 60,
        duration: Math.random() * 15 + 15,
        delay: Math.random() * 5,
        rotation: Math.random() * 360,
      });
    }

    setParticles(parts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {particles.map((particle) => (
        <img
          key={particle.id}
          src={floatingImage}
          alt=""
          className="absolute rounded-full animate-float-slow opacity-20 blur-sm"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            objectFit: 'cover',
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
            transform: `rotate(${particle.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
}
