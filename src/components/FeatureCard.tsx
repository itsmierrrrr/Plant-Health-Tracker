import { cn } from '../utils/cn';
import type { LucideIcon } from 'lucide-react';

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
};

export function FeatureCard({ icon: Icon, title, description, className }: FeatureCardProps) {
  return (
    <article className={cn('group rounded-3xl border border-[#D8E3C9] bg-[#D8E3C9] p-6 shadow-soft backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#D8E3C9] hover:bg-[#E8F0D8]', className)}>
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#476B49]/20 to-[#D8E3C9]/30 text-[#476B49] ring-1 ring-inset ring-[#D8E3C9] transition group-hover:scale-105">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-semibold text-[#1F3B2E]">{title}</h3>
      <p className="mt-3 leading-7 text-[#1F3B2E]">{description}</p>
    </article>
  );
}