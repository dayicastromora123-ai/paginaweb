import React from 'react';
import { useMockSensorData } from '../hooks/useMockSensorData';
import { useMockMosquitoDetector } from '../hooks/useMockMosquitoDetector';
import Header from './Header';
import ControlPanel from './ControlPanel';
import AlertBanner from './AlertBanner';
import StatusCard from './StatusCard';
import RealtimeChart from './RealtimeChart';
import MosquitoCounter from './MosquitoCounter';
import { ThermometerIcon, DropletIcon } from './Icons';
import type { SensorData } from '../types';

const Dashboard: React.FC = () => {
  const { isDetecting, startDetection, stopDetection, counts, lastDetection, modelReady, resetCounts } = useMockMosquitoDetector();
  const { sensorData, averages } = useMockSensorData(isDetecting);
  
  const handleDownload = () => {
    if (sensorData.length === 0) return;

    const totalDetections = Object.values(counts).reduce((sum, count) => sum + count, 0);

    // Build summary header for CSV
    const summaryContent = [
      '# Mosquito Detection Summary',
      `# Average Temperature: ${averages.avgTemp}°C`,
      `# Average Humidity: ${averages.avgHumidity}%`,
      `# Total Detections: ${totalDetections}`,
      '# --- Mosquito Counts ---',
      ...Object.entries(counts).map(([type, count]) => `# ${type}: ${count}`),
      '# -----------------------',
      '' // Add an empty line for separation
    ].join('\n');

    // Build CSV data from sensor readings
    const header = ['timestamp', 'temperature', 'humidity'];
    const rows = sensorData.map(row => 
        [row.timestamp, row.temperature, row.humidity].join(',')
    );
    const csvContent = [header.join(','), ...rows].join('\n');
    
    const fullContent = summaryContent + csvContent;

    const blob = new Blob([fullContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    
    const now = new Date();
    const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}-${String(now.getSeconds()).padStart(2, '0')}`;
    
    a.href = url;
    a.download = `mosquito_data_${timestamp}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <Header />
      <ControlPanel 
        isDetecting={isDetecting} 
        onStart={startDetection} 
        onStop={stopDetection} 
        onReset={resetCounts}
        onDownload={handleDownload}
        modelReady={modelReady} 
        isDataAvailable={sensorData.length > 0}
      />
      <AlertBanner lastDetection={lastDetection} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatusCard
          title="Avg. Temperature"
          value={`${averages.avgTemp}°C`}
          icon={<ThermometerIcon />}
        />
        <StatusCard
          title="Avg. Humidity"
          value={`${averages.avgHumidity}%`}
          icon={<DropletIcon />}
        />
        <div className="lg:col-span-2">
            <MosquitoCounter counts={counts} />
        </div>
      </div>
      
      <div className="bg-light-navy p-4 sm:p-6 rounded-lg shadow-xl">
        <h3 className="text-xl font-semibold text-lightest-slate mb-4">Sensor Data Live Feed</h3>
        <div className="h-80">
          <RealtimeChart data={sensorData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;