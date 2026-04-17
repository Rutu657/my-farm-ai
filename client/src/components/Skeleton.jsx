import { motion } from 'framer-motion';

export const Skeleton = ({ className }) => (
  <div className={`shimmer bg-gray-200 rounded-xl ${className}`} />
);

export const ProductSkeleton = () => (
  <div className="premium-card p-6 h-[400px] flex flex-col gap-4">
    <Skeleton className="w-full h-48" />
    <Skeleton className="w-3/4 h-8" />
    <Skeleton className="w-1/2 h-6" />
    <div className="mt-auto flex justify-between items-center">
      <Skeleton className="w-24 h-10 rounded-full" />
      <Skeleton className="w-16 h-10 rounded-full" />
    </div>
  </div>
);

export const StatSkeleton = () => (
  <div className="premium-card p-8 min-h-[160px] flex flex-col gap-4">
    <Skeleton className="w-12 h-12 rounded-2xl" />
    <Skeleton className="w-1/2 h-6" />
    <Skeleton className="w-3/4 h-10" />
  </div>
);
