import { cn } from '../utils/cn';

type HealthScoreGaugeProps = {
  score: number;
  label?: string;
  className?: string;
};

export function HealthScoreGauge({ score, label = 'Health Score', className }: HealthScoreGaugeProps) {
  const value = Math.max(0, Math.min(score, 100));

  return (
    <div className={cn('flex flex-col items-center justify-center rounded-3xl border border-[#D8E3C9] bg-[#FFFDF8] p-6 text-center shadow-soft', className)}>
      <div
        className="relative flex h-48 w-48 items-center justify-center rounded-full"
        style={{ background: `conic-gradient(#476B49 ${value * 3.6}deg, #D8E3C9 0deg)` }}
      >
        <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full border border-[#D8E3C9] bg-[#D8E3C9]">
          <div className="text-4xl font-bold text-[#1F3B2E]">{value}%</div>
          <div className="mt-2 text-sm uppercase tracking-[0.3em] text-[#476B49]">{label}</div>
        </div>
      </div>
      <p className="mt-5 max-w-xs text-sm leading-6 text-[#476B49]">A higher score indicates a healthier plant profile with fewer visible stress signals.</p>
    </div>
  );
}