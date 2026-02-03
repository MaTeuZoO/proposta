import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SlideContainerProps {
  children: ReactNode;
  className?: string;
  isActive?: boolean;
}

export function SlideContainer({ children, className, isActive = true }: SlideContainerProps) {
  return (
    <div
      className={cn(
        'min-h-screen w-full flex flex-col items-center justify-center',
        'px-6 py-16 md:px-12 md:py-20 lg:px-20 lg:py-24',
        'bg-background relative overflow-hidden',
        'transition-all duration-700 ease-out',
        isActive ? 'opacity-100' : 'opacity-0 pointer-events-none',
        className
      )}
    >
      {/* Subtle radial gradient overlay */}
      <div className="absolute inset-0 gradient-radial-gold opacity-50 pointer-events-none" />
      
      {/* Content container with max width */}
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        {children}
      </div>
    </div>
  );
}
