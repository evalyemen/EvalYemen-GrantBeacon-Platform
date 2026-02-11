
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 60" className={className} xmlns="http://www.w3.org/2000/svg">
    <g fill="#006699">
      {/* Semicircle Fan Motif */}
      <path d="M50 55 L40 40 Q50 35 60 40 Z" opacity="0.9" />
      <path d="M30 52 L25 35 Q35 30 42 38 Z" opacity="0.8" />
      <path d="M70 52 L75 35 Q65 30 58 38 Z" opacity="0.8" />
      <path d="M15 45 L15 28 Q25 25 30 35 Z" opacity="0.7" />
      <path d="M85 45 L85 28 Q75 25 70 35 Z" opacity="0.7" />
      <path d="M5 35 L10 20 Q18 20 20 30 Z" opacity="0.6" />
      <path d="M95 35 L90 20 Q82 20 80 30 Z" opacity="0.6" />
      {/* Radiating dots/people heads */}
      <circle cx="50" cy="32" r="3" />
      <circle cx="34" cy="35" r="3" />
      <circle cx="66" cy="35" r="3" />
      <circle cx="20" cy="42" r="3" />
      <circle cx="80" cy="42" r="3" />
    </g>
  </svg>
);

export default Logo;
