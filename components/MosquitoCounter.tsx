
import React from 'react';
import { MosquitoCounts } from '../types';
import { MOSQUITO_TYPES } from '../constants';
import { BugAntIcon } from './Icons';

interface MosquitoCounterProps {
  counts: MosquitoCounts;
}

const MosquitoCounter: React.FC<MosquitoCounterProps> = ({ counts }) => {
  const totalDetections = Object.values(counts).reduce((sum, count) => sum + count, 0);

  return (
    <div className="bg-light-navy p-5 rounded-lg shadow-lg h-full flex flex-col">
        <div className="flex items-center mb-4">
            <BugAntIcon className="w-6 h-6 mr-3 text-green"/>
            <h3 className="text-xl font-semibold text-lightest-slate">Detection Counts</h3>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-3 flex-grow">
        {MOSQUITO_TYPES.map(type => (
            <div key={type} className="flex justify-between items-baseline border-b border-lightest-navy/20 pb-1">
                <span className="text-slate text-sm">{type}</span>
                <span className="text-lightest-slate font-bold text-lg">{counts[type]}</span>
            </div>
        ))}
         </div>
         <div className="border-t-2 border-green/50 mt-4 pt-2 flex justify-between items-center">
            <span className="text-green font-bold text-md">TOTAL</span>
            <span className="text-green font-bold text-2xl">{totalDetections}</span>
         </div>
    </div>
  );
};

export default MosquitoCounter;
