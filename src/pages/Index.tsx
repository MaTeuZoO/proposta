import { useSlideNavigation } from '@/hooks/useSlideNavigation';
import { NavigationControls } from '@/components/presentation/NavigationControls';
import { SlideCover } from '@/components/presentation/slides/SlideCover';
import { SlideDiagnosis } from '@/components/presentation/slides/SlideDiagnosis';
import { SlideVision } from '@/components/presentation/slides/SlideVision';
import { SlideMethodology } from '@/components/presentation/slides/SlideMethodology';
import { SlidePillar1 } from '@/components/presentation/slides/SlidePillar1';
import { SlidePillar2 } from '@/components/presentation/slides/SlidePillar2';
import { SlidePillar3 } from '@/components/presentation/slides/SlidePillar3';
import { SlidePillar4 } from '@/components/presentation/slides/SlidePillar4';
import { SlidePillar5 } from '@/components/presentation/slides/SlidePillar5';
import { SlideProposal } from '@/components/presentation/slides/SlideProposal';
import { cn } from '@/lib/utils';

const slides = [
  SlideCover,
  SlideDiagnosis,
  SlideVision,
  SlideMethodology,
  SlidePillar1,
  SlidePillar2,
  SlidePillar3,
  SlidePillar4,
  SlidePillar5,
  SlideProposal,
];

const Index = () => {
  const {
    currentSlide,
    nextSlide,
    prevSlide,
    isFirst,
    isLast,
  } = useSlideNavigation({ totalSlides: slides.length });

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Slide Content */}
      <div className="relative">
        {slides.map((SlideComponent, index) => (
          <div
            key={index}
            className={cn(
              'absolute inset-0 transition-all duration-700 ease-out',
              index === currentSlide
                ? 'opacity-100 translate-x-0 pointer-events-auto'
                : index < currentSlide
                  ? 'opacity-0 -translate-x-full pointer-events-none'
                  : 'opacity-0 translate-x-full pointer-events-none'
            )}
          >
            <SlideComponent />
          </div>
        ))}
        
        {/* Static current slide for initial render */}
        <div className="opacity-0 pointer-events-none">
          <CurrentSlideComponent />
        </div>
      </div>

      {/* Navigation */}
      <NavigationControls
        onPrev={prevSlide}
        onNext={nextSlide}
        currentSlide={currentSlide}
        totalSlides={slides.length}
        isFirst={isFirst}
        isLast={isLast}
      />
    </div>
  );
};

export default Index;
