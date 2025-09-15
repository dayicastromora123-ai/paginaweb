
import { useState, useEffect, useCallback } from 'react';
import { MOSQUITO_TYPES } from '../constants';
import type { MosquitoCounts, MosquitoType } from '../types';

const initialCounts: MosquitoCounts = MOSQUITO_TYPES.reduce((acc, type) => {
  acc[type] = 0;
  return acc;
}, {} as MosquitoCounts);

export const useMockMosquitoDetector = () => {
  const [isDetecting, setIsDetecting] = useState(false);
  const [counts, setCounts] = useState<MosquitoCounts>(initialCounts);
  const [lastDetection, setLastDetection] = useState<{ type: MosquitoType, timestamp: number } | null>(null);
  const [modelReady, setModelReady] = useState(false);

  useEffect(() => {
    // Simulate loading the TF model
    setTimeout(() => {
      setModelReady(true);
    }, 1500);
  }, []);

  useEffect(() => {
    if (!isDetecting || !modelReady) return;

    const interval = setInterval(() => {
      // Simulate a prediction
      const detectedType = MOSQUITO_TYPES[Math.floor(Math.random() * MOSQUITO_TYPES.length)];
      
      setCounts(prevCounts => ({
        ...prevCounts,
        [detectedType]: prevCounts[detectedType] + 1,
      }));
      setLastDetection({ type: detectedType, timestamp: Date.now() });
    }, 4000); // New detection every 4 seconds

    return () => clearInterval(interval);
  }, [isDetecting, modelReady]);

  const startDetection = useCallback(() => {
    if (modelReady) {
      setIsDetecting(true);
      console.log("Mock audio capture started.");
    }
  }, [modelReady]);

  const stopDetection = useCallback(() => {
    setIsDetecting(false);
    console.log("Mock audio capture stopped.");
  }, []);
  
  const resetCounts = useCallback(() => {
      setCounts(initialCounts);
      setLastDetection(null);
  }, []);

  return { isDetecting, startDetection, stopDetection, counts, lastDetection, modelReady, resetCounts };
};
