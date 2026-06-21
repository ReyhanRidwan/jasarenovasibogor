/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import OptimizedImage from './OptimizedImage';

interface ProjectGalleryCarouselProps {
  images: string[];
  projectTitle: string;
}

export default function ProjectGalleryCarousel({ images, projectTitle }: ProjectGalleryCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 3000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [images]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
    resetTimer(); // resets the auto-slide timer
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
    resetTimer(); // resets the auto-slide timer
  };

  if (!images || images.length === 0) return null;

  return (
    <div className="flex flex-col w-full bg-zinc-900/40 p-4 border border-zinc-800 rounded-xl">
      {/* Aspect-ratio fixed viewport */}
      <div className="relative w-full aspect-video md:aspect-[16/10] bg-zinc-950 rounded-lg overflow-hidden border border-zinc-800">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full"
          >
            <OptimizedImage
              src={images[activeIndex]}
              alt={`${projectTitle} - Detail Galeri Proyek ${activeIndex + 1}`}
              aspectClass="aspect-full"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Counter indicator */}
        <div className="absolute top-3 right-3 py-1 px-2.5 rounded bg-zinc-900/90 text-[10px] font-mono font-bold text-orange-500 uppercase tracking-widest border border-zinc-800 flex items-center gap-1">
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Gambar {activeIndex + 1} / {images.length}</span>
        </div>
      </div>

      {/* Control Buttons permanently placed below the image (not hover) */}
      <div className="flex items-center justify-between mt-4">
        {/* Thumbnails list */}
        <div className="flex gap-2 items-center">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => {
                setActiveIndex(idx);
                resetTimer();
              }}
              className={`w-12 h-8 rounded overflow-hidden border transition-all ${
                activeIndex === idx ? 'border-orange-500 scale-105' : 'border-zinc-800 opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt={`Mini thumbnail ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* Arrow navigators */}
        <div className="flex gap-2">
          <button
            onClick={handlePrev}
            className="p-2 border border-zinc-700 rounded bg-zinc-800 text-zinc-300 hover:text-white hover:bg-orange-600 hover:border-orange-500 transition-all shadow active:scale-95"
            aria-label="Previous image"
            id={`btn-carousel-prev-${projectTitle.replace(/\s+/g, '-').toLowerCase()}`}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="p-2 border border-zinc-700 rounded bg-zinc-800 text-zinc-300 hover:text-white hover:bg-orange-600 hover:border-orange-500 transition-all shadow active:scale-95"
            aria-label="Next image"
            id={`btn-carousel-next-${projectTitle.replace(/\s+/g, '-').toLowerCase()}`}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
