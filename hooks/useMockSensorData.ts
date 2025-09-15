
import { useState, useEffect, useMemo } from 'react';
import type { SensorData } from '../types';

const MAX_DATA_POINTS = 50;

export const useMockSensorData = (isActive: boolean) => {
  const [data, setData] = useState<SensorData[]>([]);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      const newPoint: SensorData = {
        timestamp: Date.now(),
        temperature: parseFloat((20 + Math.random() * 15).toFixed(1)), // 20-35°C
        humidity: parseFloat((40 + Math.random() * 50).toFixed(1)), // 40-90%
      };

      setData(prevData => {
        const updatedData = [...prevData, newPoint];
        if (updatedData.length > MAX_DATA_POINTS) {
          return updatedData.slice(updatedData.length - MAX_DATA_POINTS);
        }
        return updatedData;
      });
    }, 2500); // New data every 2.5 seconds

    return () => clearInterval(interval);
  }, [isActive]);

  const averages = useMemo(() => {
    if (data.length === 0) {
      return { avgTemp: 0, avgHumidity: 0 };
    }
    const totalTemp = data.reduce((sum, d) => sum + d.temperature, 0);
    const totalHumidity = data.reduce((sum, d) => sum + d.humidity, 0);
    return {
      avgTemp: parseFloat((totalTemp / data.length).toFixed(1)),
      avgHumidity: parseFloat((totalHumidity / data.length).toFixed(1)),
    };
  }, [data]);

  return { sensorData: data, averages };
};
