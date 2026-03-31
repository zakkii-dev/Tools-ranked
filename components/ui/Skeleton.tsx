'use client';
// components/ui/Skeleton.tsx
import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'rounded-lg skeleton',
        className
      )}
    />
  );
}

export function BlogCardSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden bg-[#0d1420]/60 border border-white/[0.06]">
      <Skeleton className="h-48 w-full rounded-none" />
      <div className="p-6 space-y-3">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <Skeleton className="h-7 w-7 rounded-full" />
            <Skeleton className="h-3 w-24" />
          </div>
          <Skeleton className="h-3 w-12" />
        </div>
      </div>
    </div>
  );
}

export function ToolCardSkeleton() {
  return (
    <div className="rounded-2xl bg-[#0d1420]/60 border border-white/[0.06] p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Skeleton className="w-12 h-12 rounded-xl" />
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-16" />
          </div>
        </div>
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-3 w-full mb-1" />
      <Skeleton className="h-3 w-4/5 mb-4" />
      <div className="flex gap-1.5 mb-5">
        {[1, 2, 3].map((i) => <Skeleton key={i} className="h-5 w-16 rounded-md" />)}
      </div>
      <div className="flex justify-between items-center pt-4 border-t border-white/[0.06]">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-8 w-20 rounded-lg" />
      </div>
    </div>
  );
}
