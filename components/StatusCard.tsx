
import React from 'react';

interface StatusCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
}

const StatusCard: React.FC<StatusCardProps> = ({ title, value, icon }) => {
  return (
    <div className="bg-light-navy p-5 rounded-lg shadow-lg flex items-center space-x-4">
      <div className="bg-lightest-navy p-3 rounded-full text-green">
        {icon}
      </div>
      <div>
        <p className="text-slate text-sm font-medium">{title}</p>
        <p className="text-2xl font-bold text-lightest-slate">{value}</p>
      </div>
    </div>
  );
};

export default StatusCard;
