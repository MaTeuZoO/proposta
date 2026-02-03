import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface NavigationControlsProps {
  onPrev: () => void;
  onNext: () => void;
  currentSlide: number;
  totalSlides: number;
  isFirst: boolean;
  isLast: boolean;
}

export function NavigationControls({
  onPrev,
  onNext,
  currentSlide,
  totalSlides,
  isFirst,
  isLast,
}: NavigationControlsProps) {
  return (
    <>
      {/* Side Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onPrev}
        disabled={isFirst}
        className={cn(
          'fixed left-4 top-1/2 -translate-y-1/2 z-50',
          'w-12 h-12 md:w-14 md:h-14 rounded-full',
          'glass-card border-gold-subtle',
          'hover:bg-primary/20 hover:border-primary/40',
          'transition-all duration-300',
          'disabled:opacity-20 disabled:cursor-not-allowed disabled:hover:bg-transparent',
          'md:left-6'
        )}
      >
        <ChevronLeft className="w-6 h-6 text-foreground" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={onNext}
        disabled={isLast}
        className={cn(
          'fixed right-4 top-1/2 -translate-y-1/2 z-50',
          'w-12 h-12 md:w-14 md:h-14 rounded-full',
          'glass-card border-gold-subtle',
          'hover:bg-primary/20 hover:border-primary/40',
          'transition-all duration-300',
          'disabled:opacity-20 disabled:cursor-not-allowed disabled:hover:bg-transparent',
          'md:right-6'
        )}
      >
        <ChevronRight className="w-6 h-6 text-foreground" />
      </Button>

      {/* Bottom Progress Bar */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
        <div className="glass-card px-4 py-3 rounded-full flex items-center gap-2">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => {
                // Calculate direction and navigate
                const diff = index - currentSlide;
                if (diff > 0) {
                  for (let i = 0; i < diff; i++) onNext();
                } else {
                  for (let i = 0; i < Math.abs(diff); i++) onPrev();
                }
              }}
              className={cn(
                'h-2 rounded-full transition-all duration-500 ease-out',
                index === currentSlide
                  ? 'w-8 gradient-gold glow-gold-subtle'
                  : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
              )}
            />
          ))}
        </div>
      </div>

      {/* Slide Counter */}
      <div className="fixed bottom-8 right-6 z-50">
        <div className="glass-card px-4 py-2 rounded-full">
          <span className="text-primary font-bold">{String(currentSlide + 1).padStart(2, '0')}</span>
          <span className="text-muted-foreground mx-1">/</span>
          <span className="text-muted-foreground">{String(totalSlides).padStart(2, '0')}</span>
        </div>
      </div>
    </>
  );
}
