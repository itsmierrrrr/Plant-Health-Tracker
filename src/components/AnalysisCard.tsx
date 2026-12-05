import { cn } from '../utils/cn';
import { BadgeCheck, CalendarDays, Droplets, Sprout } from 'lucide-react';
import type { AnalysisItem } from '../data/mockData';
import { ResponsiveImage } from './ResponsiveImage';

type AnalysisCardProps = {
  analysis: AnalysisItem;
  className?: string;
};

export function AnalysisCard({ analysis, className }: AnalysisCardProps) {
  return (
    <article className={cn('group overflow-hidden rounded-3xl border border-[#D8E3C9] bg-[#FFFDF8] shadow-soft transition duration-300 hover:-translate-y-1 hover:border-leaf-400/30', className)}>
      <div className="relative h-48 overflow-hidden">
        <ResponsiveImage src={analysis.image} alt={analysis.plantName} sizes="(min-width: 1024px) 33vw, 100vw" className="transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1F3B2E]/75 via-[#1F3B2E]/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-[#FFFDF8] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#1F3B2E]">
          {analysis.status}
        </span>
      </div>
      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-xl font-semibold text-[#1F3B2E]">{analysis.plantName}</h3>
          <p className="mt-1 text-sm text-[#476B49]">{analysis.species}</p>
        </div>
        <p className="line-clamp-2 text-sm leading-6 text-[#1F3B2E]">{analysis.notes}</p>
        <div className="flex flex-wrap gap-3 text-sm text-[#1F3B2E]">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#D8E3C9] px-3 py-1.5">
            <BadgeCheck className="h-4 w-4 text-[#476B49]" />
            {analysis.healthScore}% health
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#D8E3C9] px-3 py-1.5">
            <Sprout className="h-4 w-4 text-[#476B49]" />
            {analysis.confidence}% confidence
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#D8E3C9] px-3 py-1.5">
            <CalendarDays className="h-4 w-4 text-[#476B49]" />
            {analysis.date}
          </span>
        </div>
        <div className="rounded-2xl border border-leaf-400/15 bg-[#E8F0D8] p-4 text-sm text-[#1F3B2E]">
          <div className="mb-2 flex items-center gap-2 font-semibold text-[#476B49]">
            <Droplets className="h-4 w-4" />
            Recommendation
          </div>
          <p>{analysis.recommendation}</p>
        </div>
      </div>
    </article>
  );
}