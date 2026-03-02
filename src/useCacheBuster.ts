import { useState, useEffect } from 'react';

/**
 * A custom hook to generate a cache-busting key.
 * It sets an initial key and then updates it after a delay,
 * forcing components that use it to re-render.
 * This is used to bypass browser cache for generated images.
 */
export const useCacheBuster = (delay: number = 5000) => {
  const [cacheKey, setCacheKey] = useState(Date.now());

  useEffect(() => {
    const timer = setTimeout(() => {
      setCacheKey(Date.now());
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  return cacheKey;
};
