'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface CircularProgressProps {
  duration: number;
  onComplete: () => void;
  size?: number;
  strokeWidth?: number;
  colorClass?: string;
}

export function CircularProgress({
  duration,
  onComplete,
  size = 200,
  strokeWidth = 12,
  colorClass = "text-accent"
}: CircularProgressProps) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (duration > 0) {
      setTimeLeft(duration);
    }
  }, [duration]);

  useEffect(() => {
    if (timeLeft <= 0) {
      if (duration > 0) { // Only call onComplete if it was a real countdown
        onComplete();
      }
      return;
    }

    const intervalId = setInterval(() => {
      setTimeLeft((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timeLeft, onComplete, duration]);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = ((duration - timeLeft) / duration) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          className="stroke-border"
          fill="transparent"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          className={colorClass === 'text-primary' ? 'stroke-primary' : 'stroke-accent'}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          strokeLinecap="round"
          animate={{ strokeDashoffset: circumference - progress }}
          transition={{ duration: 1, ease: 'linear' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={`text-5xl font-bold font-mono ${colorClass}`}>{timeLeft}</span>
      </div>
    </div>
  );
}
