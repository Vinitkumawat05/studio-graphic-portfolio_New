
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, MousePointerClick } from 'lucide-react';
import { Project, toWorkSlug } from '../types';

interface PortfolioGridProps {
  projects: Project[];
}

const AUTO_ADVANCE_MS = 6500;

const PortfolioGrid: React.FC<PortfolioGridProps> = ({ projects }) => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [cursorType, setCursorType] = useState<'prev' | 'next' | null>(null);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const activeProject = projects[currentIndex] ?? projects[0];

  const goToIndex = (nextIndex: number) => {
    if (!projects.length) return;

    const normalizedIndex = (nextIndex + projects.length) % projects.length;
    setCurrentIndex(normalizedIndex);
  };

  const goToNext = () => {
    goToIndex(currentIndex + 1);
  };

  const goToPrevious = () => {
    goToIndex(currentIndex - 1);
  };

  const openCurrentProject = () => {
    if (activeProject) {
      navigate(`/work/${toWorkSlug(activeProject.title)}`);
    }
  };

  useEffect(() => {
    if (!projects.length) return;

    const timeoutId = window.setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
    }, AUTO_ADVANCE_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [currentIndex, projects.length]);

  useEffect(() => {
    if (!projects.length) return;

    const nextProject = projects[(currentIndex + 1) % projects.length];
    const image = new Image();
    image.src = nextProject.imageUrl;
  }, [currentIndex, projects]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: coarse)');

    const updateTouchState = () => setIsTouchDevice(mediaQuery.matches);

    updateTouchState();
    mediaQuery.addEventListener('change', updateTouchState);

    return () => mediaQuery.removeEventListener('change', updateTouchState);
  }, []);

  const handlePointerMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice || !sectionRef.current) return;

    const rect = sectionRef.current.getBoundingClientRect();
    const relativeX = (event.clientX - rect.left) / rect.width;

    setCursorPosition({ x: event.clientX, y: event.clientY });
    setCursorType(relativeX < 0.3 ? 'prev' : relativeX > 0.7 ? 'next' : null);
  };

  const handlePointerLeave = () => {
    setCursorType(null);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToNext();
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToPrevious();
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openCurrentProject();
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;

    const endX = event.changedTouches[0].clientX;
    const diff = touchStartXRef.current - endX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goToNext();
      } else {
        goToPrevious();
      }
    }

    touchStartXRef.current = null;
  };

  if (!projects.length || !activeProject) {
    return null;
  }

  return (
    <div className="w-full">
      <div
        ref={sectionRef}
        className="relative w-full focus:outline-none"
        tabIndex={0}
        role="region"
        aria-label="Project showcase carousel"
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
      >
        <div className="absolute inset-x-4 top-4 z-30 flex gap-2 md:gap-3">
          {projects.map((project, index) => {
            const isActive = index === currentIndex;
            const isCompleted = index < currentIndex;

            return (
              <div
                key={`${project.id}-progress`}
                className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/25"
              >
                <motion.div
                  key={`${project.id}-${isActive ? currentIndex : isCompleted ? 'completed' : 'pending'}`}
                  className="h-full rounded-full bg-white"
                  animate={{
                    width: isActive ? '100%' : isCompleted ? '100%' : '0%'
                  }}
                  initial={{ width: isActive ? '0%' : isCompleted ? '100%' : '0%' }}
                  transition={{
                    ease: 'linear',
                    duration: isActive ? AUTO_ADVANCE_MS / 1000 : 0.2
                  }}
                />
              </div>
            );
          })}
        </div>

        <div className="relative h-[calc(110vh-80px)] overflow-hidden rounded-[28px] bg-[#f1f1f1] md:h-[calc(110vh-100px)] lg:h-[calc(110vh-120px)]">
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.995 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <img
                src={activeProject.imageUrl}
                alt={activeProject.title}
                className="h-full w-full object-cover"
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-0 z-20 flex">
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Previous project"
              className="relative h-full w-[30%] border-0 bg-transparent outline-none"
              style={isTouchDevice ? undefined : { cursor: 'none' }}
            />

            <button
              type="button"
              onClick={openCurrentProject}
              aria-label={`Open ${activeProject.title}`}
              className="relative h-full w-[40%] border-0 bg-transparent outline-none"
              style={isTouchDevice ? undefined : { cursor: 'pointer' }}
            />

            <button
              type="button"
              onClick={goToNext}
              aria-label="Next project"
              className="relative h-full w-[30%] border-0 bg-transparent outline-none"
              style={isTouchDevice ? undefined : { cursor: 'none' }}
            />
          </div>

          {!isTouchDevice && (
            <div
              className="pointer-events-none fixed left-0 top-0 z-[60]"
              style={{
                opacity: cursorType ? 1 : 0,
                transform: `translate(${cursorPosition.x}px, ${cursorPosition.y}px) translate(-50%, -50%)`,
                transition: 'opacity 120ms ease-out',
                willChange: 'transform'
              }}
              aria-hidden="true"
            >
              <img
                src={cursorType === 'prev' ? '/assets/icon/previus-arrow.png' : '/assets/icon/next-arrow.png'}
                alt=""
                className="block h-28 w-28 drop-shadow-[0_0_16px_rgba(255,255,255,0.45)] md:h-40 md:w-40"
              />
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 z-30 flex justify-center pb-5 md:pb-8">
            <div className="flex flex-col items-center text-center text-white">
              <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-white/75 md:text-[11px]">
                {activeProject.category}
              </p>
              <h3 className="mt-1 max-w-[90%] text-base font-medium tracking-[-0.06em] md:text-2xl lg:text-3xl">
                {activeProject.title}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioGrid;
