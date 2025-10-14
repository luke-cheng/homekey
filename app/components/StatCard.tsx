'use client';

import { useState } from 'react';

interface SourceData {
  name: string;
  value: string | number;
  url: string;
}

interface StatCardProps {
  title: string;
  sources: SourceData[];
  hasDiscrepancy: boolean;
  format: 'currency' | 'percentage' | 'number' | 'trend' | 'text';
}

export default function StatCard({ title, sources, hasDiscrepancy, format }: StatCardProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  const formatValue = (value: string | number) => {
    switch (format) {
      case 'currency':
        return `$${typeof value === 'number' ? value.toLocaleString() : value}`;
      case 'percentage':
        return `${value}%`;
      case 'trend':
        return String(value).charAt(0).toUpperCase() + String(value).slice(1);
      case 'text':
        return String(value);
      default:
        return String(value);
    }
  };

  const getAverageValue = () => {
    if (format === 'trend' || format === 'text') {
      return sources[0].value;
    }
    const numericValues = sources.map(s => typeof s.value === 'number' ? s.value : 0);
    const average = numericValues.reduce((a, b) => a + b, 0) / numericValues.length;
    return average;
  };

  const getMaxDeviation = () => {
    if (format === 'trend' || format === 'text') return 0;
    const numericValues = sources.map(s => typeof s.value === 'number' ? s.value : 0);
    const average = numericValues.reduce((a, b) => a + b, 0) / numericValues.length;
    return Math.max(...numericValues.map(v => Math.abs(v - average)));
  };

  const averageValue = getAverageValue();
  const maxDeviation = getMaxDeviation();

  return (
    <div className="relative">
      <div 
        className={`p-4 rounded-lg border-2 transition-all duration-200 ${
          hasDiscrepancy 
            ? 'border-red-300 bg-red-50 hover:border-red-400' 
            : 'border-gray-200 bg-gray-50 hover:border-gray-300'
        }`}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
        <div className={`text-2xl font-bold ${hasDiscrepancy ? 'text-red-600' : 'text-gray-900'}`}>
          {formatValue(averageValue)}
        </div>
        {hasDiscrepancy && (
          <div className="flex items-center mt-2">
            <svg className="w-4 h-4 text-red-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span className="text-xs text-red-600">Discrepancy detected</span>
          </div>
        )}
      </div>

      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute z-10 w-80 p-4 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg tooltip-animate">
          <div className="text-sm font-medium text-gray-900 mb-3">{title} - Source Comparison</div>
          <div className="space-y-2">
            {sources.map((source, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-2 ${
                    index === 0 ? 'bg-blue-500' : index === 1 ? 'bg-green-500' : 'bg-purple-500'
                  }`}></div>
                  <span className="text-sm text-gray-700">{source.name}</span>
                </div>
                <div className="text-sm font-medium text-gray-900">
                  {formatValue(source.value)}
                </div>
              </div>
            ))}
          </div>
          {hasDiscrepancy && format !== 'trend' && format !== 'text' && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <div className="text-xs text-gray-600">
                Max deviation: {formatValue(maxDeviation)}
              </div>
            </div>
          )}
          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="flex flex-wrap gap-1">
              {sources.map((source, index) => (
                <a
                  key={index}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded hover:bg-blue-200 transition-colors"
                >
                  View on {source.name}
                  <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
