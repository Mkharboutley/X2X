import React from 'react';

export default function ClayProgressRing({ 
  progress, 
  size = 120, 
  strokeWidth = 8,
  color = 'purple'
}) {
  const normalizedRadius = (size - strokeWidth * 2) / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDasharray = `${circumference} ${circumference}`;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  
  const colors = {
    purple: { light: '#9333ea', dark: '#a78bfa' },
    blue: { light: '#3b82f6', dark: '#60a5fa' },
    green: { light: '#10b981', dark: '#34d399' },
    pink: { light: '#ec4899', dark: '#f472b6' }
  };
  
  const [theme, setTheme] = React.useState('light');
  React.useEffect(() => {
    // A simple way to detect theme without full context
    if(document.documentElement.classList.contains('dark')) {
      setTheme('dark');
    }
    const observer = new MutationObserver(() => {
        setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);


  return (
    <div className="clay-element p-4 flex items-center justify-center" style={{ width: size + 40, height: size + 40 }}>
      <div className="relative">
        <svg
          height={size}
          width={size}
          className="transform -rotate-90"
        >
          <circle
            stroke="var(--clay-input-shadow-1)"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={normalizedRadius}
            cx={size / 2}
            cy={size / 2}
          />
          <circle
            stroke={colors[color][theme]}
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={strokeDasharray}
            style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.5s ease-in-out' }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={size / 2}
            cy={size / 2}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-primary">{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );
}