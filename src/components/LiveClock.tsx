import React, { useEffect, useState } from 'react';

const format2 = (value: number) => String(value).padStart(2, '0');

const ClockBlock: React.FC<{ label: string; value: string; danger?: boolean }> = ({
  label,
  value,
  danger = false,
}) => {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="text-[8px] tracking-[0.18em] font-semibold text-rose-400 uppercase">
        {label}
      </span>
      <div className="relative w-[34px] h-[34px] xl:w-[40px] xl:h-[40px] rounded-lg border border-white/20 bg-gradient-to-b from-zinc-800 to-zinc-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_4px_10px_rgba(0,0,0,0.35)] overflow-hidden">
        <div className="absolute inset-x-0 top-1/2 h-px bg-white/20" />
        <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 bg-white/10 blur-[1px]" />
        <span
          className={`absolute inset-0 flex items-center justify-center font-mono text-[19px] xl:text-[23px] leading-none tracking-tight ${
            danger ? 'text-rose-400' : 'text-zinc-100'
          }`}
        >
          {value}
        </span>
      </div>
    </div>
  );
};

const LiveClock: React.FC = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const day = format2(now.getDate());
  const hours = format2(now.getHours());
  const minutes = format2(now.getMinutes());
  const seconds = format2(now.getSeconds());

  return (
    <div className="hidden lg:flex items-end gap-1 rounded-xl px-1.5 py-1 border border-violet-800/60 bg-black/35">
      <ClockBlock label="Days" value={day} />
      <span className="pb-1.5 text-zinc-200 text-sm xl:text-base font-semibold">:</span>
      <ClockBlock label="Hrs" value={hours} />
      <span className="pb-1.5 text-zinc-200 text-sm xl:text-base font-semibold">:</span>
      <ClockBlock label="Min" value={minutes} />
      <span className="pb-1.5 text-zinc-200 text-sm xl:text-base font-semibold">:</span>
      <ClockBlock label="Sec" value={seconds} danger />
    </div>
  );
};

export default LiveClock;
