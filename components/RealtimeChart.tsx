
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { SensorData } from '../types';

interface RealtimeChartProps {
  data: SensorData[];
}

const RealtimeChart: React.FC<RealtimeChartProps> = ({ data }) => {
  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };
    
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{
          top: 5,
          right: 20,
          left: -10,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#233554" />
        <XAxis 
          dataKey="timestamp" 
          tickFormatter={formatTimestamp} 
          stroke="#8892b0"
          fontSize={12}
        />
        <YAxis 
            yAxisId="left" 
            stroke="#f56565" 
            label={{ value: 'Temp (°C)', angle: -90, position: 'insideLeft', fill: '#f56565', dy: 40 }} 
            fontSize={12}
        />
        <YAxis 
            yAxisId="right" 
            orientation="right" 
            stroke="#4fd1c5" 
            label={{ value: 'Humidity (%)', angle: 90, position: 'insideRight', fill: '#4fd1c5', dy: -60 }}
            fontSize={12}
        />
        <Tooltip 
          contentStyle={{ backgroundColor: '#0a192f', border: '1px solid #233554', color: '#ccd6f6' }}
          labelFormatter={formatTimestamp}
          formatter={(value, name) => [`${value}${name === 'Temperature' ? '°C' : '%'}`, name]}
        />
        <Legend wrapperStyle={{ color: '#ccd6f6' }} />
        <Line 
          yAxisId="left" 
          type="monotone" 
          dataKey="temperature" 
          stroke="#f56565" 
          strokeWidth={2}
          dot={false}
          name="Temperature"
        />
        <Line 
          yAxisId="right" 
          type="monotone" 
          dataKey="humidity" 
          stroke="#4fd1c5"
          strokeWidth={2}
          dot={false}
          name="Humidity"
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default RealtimeChart;
