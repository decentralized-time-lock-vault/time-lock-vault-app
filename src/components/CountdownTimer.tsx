'use client';

import { useEffect, useState } from 'react';

type CountdownTimerProps = {
  expirationTimestamp: number;
  onExpire?: () => void;
};

type TimeParts = {
  total: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeRemaining(expirationTimestamp: number): TimeParts {
  const total = Math.max(expirationTimestamp - Date.now(), 0);
  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));

  return { total, days, hours, minutes, seconds };
}

function formatValue(value: number) {
  return value.toString().padStart(2, '0');
}

export default function CountdownTimer({ expirationTimestamp, onExpire }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeParts>(() => getTimeRemaining(expirationTimestamp));

  useEffect(() => {
    const updateTimer = () => {
      const next = getTimeRemaining(expirationTimestamp);
      setTimeLeft(next);
      if (next.total === 0) {
        onExpire?.();
      }
    };

    updateTimer();
    const interval = window.setInterval(updateTimer, 1000);

    return () => window.clearInterval(interval);
  }, [expirationTimestamp, onExpire]);

  const values = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-4">
      {values.map((block) => (
        <div key={block.label} className="rounded-[1.75rem] border border-slate-800/80 bg-slate-950/90 p-4 text-center shadow-inner shadow-black/10">
          <p className="text-4xl font-semibold tracking-tight text-white">{formatValue(block.value)}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.26em] text-slate-500">{block.label}</p>
        </div>
      ))}
    </div>
  );
}
