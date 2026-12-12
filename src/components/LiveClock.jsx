import { useEffect, useState } from 'react';

export function LiveClock() {
  const [time, setTime] = useState(() => formatTashkentTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(formatTashkentTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="font-mono-code text-xs font-medium text-emerald-300/90 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full tabular-nums">
      {time}
    </span>
  );
}

function formatTashkentTime() {
  try {
    return new Intl.DateTimeFormat('uz-UZ', {
      timeZone: 'Asia/Tashkent',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return new Date().toLocaleTimeString('en-GB', { hour12: false });
  }
}
