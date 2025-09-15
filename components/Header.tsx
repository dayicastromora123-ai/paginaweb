
import React from 'react';
import { MosquitoIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="flex items-center space-x-4 mb-4">
       <div className="text-green">
         <MosquitoIcon className="w-12 h-12" />
       </div>
       <div>
        <h1 className="text-3xl sm:text-4xl font-bold text-lightest-slate tracking-tight">
            Mosquito Detection Dashboard
        </h1>
        <p className="text-slate text-md">
            Real-time environmental monitoring and audio-based threat analysis.
        </p>
       </div>
    </header>
  );
};

export default Header;
