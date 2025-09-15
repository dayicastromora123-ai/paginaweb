import React from 'react';
import { PlayIcon, PauseIcon, RefreshIcon, CpuChipIcon, DownloadIcon } from './Icons';

interface ControlPanelProps {
  isDetecting: boolean;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
  onDownload: () => void;
  modelReady: boolean;
  isDataAvailable: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ isDetecting, onStart, onStop, onReset, onDownload, modelReady, isDataAvailable }) => {
  return (
    <div className="bg-light-navy p-4 rounded-lg shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center space-x-3">
        <CpuChipIcon className="w-6 h-6 text-green" />
        <span className={`text-lg font-medium ${modelReady ? 'text-green' : 'text-yellow-400'}`}>
          {modelReady ? 'Detection Model Ready' : 'Loading Detection Model...'}
        </span>
      </div>
      <div className="flex items-center space-x-2 sm:space-x-4">
        {isDetecting ? (
          <button
            onClick={onStop}
            className="flex items-center justify-center bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200 disabled:opacity-50"
          >
            <PauseIcon className="w-5 h-5 mr-2"/>
            Stop Detection
          </button>
        ) : (
          <button
            onClick={onStart}
            disabled={!modelReady}
            className="flex items-center justify-center bg-green hover:bg-opacity-80 text-navy font-bold py-2 px-4 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <PlayIcon className="w-5 h-5 mr-2"/>
            Start Detection
          </button>
        )}
        <button
            onClick={onReset}
            className="flex items-center justify-center bg-slate hover:bg-light-slate text-navy font-bold py-2 px-4 rounded-lg transition-colors duration-200"
          >
            <RefreshIcon className="w-5 h-5 mr-2"/>
            Reset Counts
        </button>
        <button
            onClick={onDownload}
            disabled={!isDataAvailable}
            className="flex items-center justify-center bg-slate hover:bg-light-slate text-navy font-bold py-2 px-4 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <DownloadIcon className="w-5 h-5 mr-2"/>
            Download Data
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;