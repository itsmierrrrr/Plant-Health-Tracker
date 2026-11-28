import { cn } from '../utils/cn';

type LoadingSkeletonProps = {
  className?: string;
};

export function LoadingSkeleton({ className }: LoadingSkeletonProps) {
  return <div className={cn('animate-pulse rounded-2xl bg-gradient-to-r from-[#E8F0D8] via-[#D8E3C9] to-[#E8F0D8] bg-[length:200%_100%]', className)} />;
}