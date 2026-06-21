/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Eye, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import OptimizedImage from './OptimizedImage';

interface BeforeAfterSliderProps {
  beforeImg: string;
  afterImg: string;
  beforeAlt?: string;
  afterAlt?: string;
  title?: string;
}

export default function BeforeAfterSlider({
  beforeImg,
  afterImg,
  beforeAlt = "Foto Sebelum",
  afterAlt = "Foto Setelah",
  title
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  useEffect(() => {
    const handleWindowMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    };

    const handleWindowTouchMove = (e: TouchEvent) => {
      if (!isDragging) return;
      if (e.touches.length > 0) {
        handleMove(e.touches[0].clientX);
      }
    };

    const handleMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', handleWindowMouseMove);
      window.addEventListener('touchmove', handleWindowTouchMove, { passive: true });
    }
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('touchmove', handleWindowTouchMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="flex flex-col w-full">
      {title && (
        <h4 className="text-zinc-300 font-sans font-bold text-xs uppercase tracking-widest mb-3 flex items-center gap-1.5">
          <Eye className="w-4 h-4 text-orange-500 animate-pulse" />
          <span>{title} (Geser Slider Untuk Melihat Perbandingan)</span>
        </h4>
      )}

      <div
        ref={containerRef}
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
        className="relative w-full aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900 select-none cursor-ew-resize group"
      >
        {/* AFTER IMAGE (Bottom - Full width) */}
        <div className="absolute inset-0 w-full h-full">
          <OptimizedImage
            src={afterImg}
            alt={afterAlt}
            aspectClass="aspect-video"
            className="w-full h-full object-cover"
          />
          {/* Label untuk Sesudah */}
          <div className="absolute right-4 bottom-4 z-10 py-1.5 px-3 rounded bg-orange-600/90 backdrop-blur-sm border border-orange-500 text-[10px] font-sans font-bold text-white uppercase tracking-widest flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-yellow-300 fill-yellow-300 animate-spin" />
            Sesudah (After)
          </div>
        </div>

        {/* BEFORE IMAGE (Top - Clipped width) */}
        <div
          className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-10"
          style={{ width: `${sliderPosition}%` }}
        >
          <div className="absolute inset-0 min-w-[300px] md:min-w-[600px] lg:min-w-[800px] h-full w-[100vw]">
            <OptimizedImage
              src={beforeImg}
              alt={beforeAlt}
              aspectClass="aspect-video"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Label untuk Sebelum */}
          <div className="absolute left-4 bottom-4 z-10 py-1.5 px-3 rounded bg-zinc-950/80 backdrop-blur-sm border border-zinc-800 text-[10px] font-sans font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1">
            <AlertCircle className="w-3 h-3 text-red-500" />
            Sebelum (Before)
          </div>
        </div>

        {/* DIVIDER LINE AND DRAG HANDLE */}
        <div
          className="absolute top-0 bottom-0 z-20 w-1 bg-white hover:bg-orange-500 cursor-ew-resize transition-colors duration-200"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-orange-600 hover:bg-orange-500 text-white flex items-center justify-center shadow-lg border border-white hover:scale-110 active:scale-95 transition-all">
            <div className="flex gap-0.5 items-center justify-center text-[10px] font-extrabold font-sans">
              <span>‹</span>
              <span>›</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
