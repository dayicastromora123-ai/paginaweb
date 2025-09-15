
import React, { useState, useEffect } from 'react';
import type { MosquitoType } from '../types';
import { BellIcon } from './Icons';

interface AlertBannerProps {
  lastDetection: { type: MosquitoType, timestamp: number } | null;
}

const ALERT_DURATION = 5000; // 5 seconds
const ALERT_COOLDOWN = 2000; // 2 seconds

const AlertBanner: React.FC<AlertBannerProps> = ({ lastDetection }) => {
  const [showAlert, setShowAlert] = useState(false);
  const [lastAlertTimestamp, setLastAlertTimestamp] = useState(0);

  useEffect(() => {
    if (lastDetection && lastDetection.timestamp > lastAlertTimestamp + ALERT_COOLDOWN) {
      setShowAlert(true);
      setLastAlertTimestamp(Date.now());

      const timer = setTimeout(() => {
        setShowAlert(false);
      }, ALERT_DURATION);

      return () => clearTimeout(timer);
    }
  }, [lastDetection, lastAlertTimestamp]);

  return (
    <div className={`transition-all duration-500 ease-in-out ${showAlert ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
      {lastDetection && (
        <div className="bg-red-alert/90 text-white p-4 rounded-lg shadow-lg flex items-center space-x-4">
          <BellIcon className="w-8 h-8 animate-pulse" />
          <div>
            <h4 className="font-bold text-lg">ALERT: Mosquito Detected!</h4>
            <p className="text-md">Type: <span className="font-semibold">{lastDetection.type}</span></p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlertBanner;
