import React from 'react';

export default function FloralDecor({ className = "", variant = "top-right" }) {
  const positions = {
    "top-right": "top-0 right-0",
    "bottom-left": "bottom-0 left-0 rotate-180",
    "top-left": "top-0 left-0 -scale-x-100",
    "bottom-right": "bottom-0 right-0 rotate-180 -scale-x-100",
  };

  return (
    <div className={`absolute ${positions[variant]} pointer-events-none opacity-15 ${className}`}>
      <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
        <path d="M180 20C160 40 140 30 120 50C100 70 110 90 90 110C70 130 50 120 30 140" 
              stroke="hsl(var(--primary))" strokeWidth="2" fill="none"/>
        <circle cx="180" cy="20" r="8" fill="hsl(var(--primary))" opacity="0.4"/>
        <circle cx="120" cy="50" r="12" fill="hsl(var(--accent))" opacity="0.3"/>
        <circle cx="90" cy="110" r="10" fill="hsl(var(--primary))" opacity="0.3"/>
        <circle cx="30" cy="140" r="6" fill="hsl(var(--accent))" opacity="0.4"/>
        <path d="M160 10C150 25 155 40 145 55" stroke="hsl(var(--accent))" strokeWidth="1.5" fill="none"/>
        <circle cx="145" cy="55" r="5" fill="hsl(var(--primary))" opacity="0.25"/>
        <path d="M170 40C165 55 155 60 150 75" stroke="hsl(var(--primary))" strokeWidth="1" fill="none"/>
        <circle cx="150" cy="75" r="7" fill="hsl(var(--accent))" opacity="0.2"/>
        {/* Petals */}
        <ellipse cx="120" cy="50" rx="8" ry="16" fill="hsl(var(--primary))" opacity="0.15" transform="rotate(30 120 50)"/>
        <ellipse cx="120" cy="50" rx="8" ry="16" fill="hsl(var(--primary))" opacity="0.15" transform="rotate(90 120 50)"/>
        <ellipse cx="120" cy="50" rx="8" ry="16" fill="hsl(var(--primary))" opacity="0.15" transform="rotate(150 120 50)"/>
        <ellipse cx="90" cy="110" rx="6" ry="12" fill="hsl(var(--accent))" opacity="0.15" transform="rotate(45 90 110)"/>
        <ellipse cx="90" cy="110" rx="6" ry="12" fill="hsl(var(--accent))" opacity="0.15" transform="rotate(105 90 110)"/>
        <ellipse cx="90" cy="110" rx="6" ry="12" fill="hsl(var(--accent))" opacity="0.15" transform="rotate(165 90 110)"/>
      </svg>
    </div>
  );
}