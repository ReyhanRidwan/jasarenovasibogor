/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IMAGES } from '../constants/images';

interface OptimizedImageProps {
  src: string;
  alt: string;
  aspectClass?: string; // e.g., 'aspect-video', 'aspect-square', 'aspect-[4/3]', 'aspect-[16/9]'
  className?: string; // custom classes for the img element
  wrapperClass?: string; // custom classes for the wrapper div
}

export default function OptimizedImage({
  src,
  alt,
  aspectClass = 'aspect-video',
  className = 'w-full h-full object-cover',
  wrapperClass = 'w-full h-full'
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [errorSrc, setErrorSrc] = useState<string | null>(null);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setErrorSrc(IMAGES.fallback);
    setIsLoaded(true); // set loaded to true so we reveal the fallback immediately
  };

  const finalSrc = errorSrc || src || IMAGES.fallback;

  return (
    <div className={`relative bg-zinc-800 overflow-hidden ${aspectClass} ${wrapperClass}`}>
      {/* Loading Skeleton Placeholder */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            key="skeleton"
            initial={{ opacity: 0.6 }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            exit={{ opacity: 0 }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: "easeInOut"
            }}
            className="absolute inset-0 bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800"
          />
        )}
      </AnimatePresence>

      {/* Real Animated Image */}
      <motion.img
        src={finalSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={handleLoad}
        onError={handleError}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 1.05 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`${className} ${isLoaded ? 'filter-none' : 'blur-sm'}`}
      />
    </div>
  );
}
