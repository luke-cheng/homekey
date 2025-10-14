'use client';

import { useState } from 'react';
import PropertyHeader from './PropertyHeader';
import PropertyStats from './PropertyStats';
import PropertyDetails from './PropertyDetails';
import AIAgentPanel from './AIAgentPanel';
import { mockPropertyData } from '../data/mockData';

export default function PropertyDashboard() {
  const [isAIPanelOpen, setIsAIPanelOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <PropertyHeader property={mockPropertyData} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
          <div className="lg:col-span-2 space-y-6">
            <PropertyStats property={mockPropertyData} />
            <PropertyDetails property={mockPropertyData} />
          </div>
          
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <button
                onClick={() => setIsAIPanelOpen(true)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                Ask AI Agent
              </button>
            </div>
          </div>
        </div>
      </div>

      <AIAgentPanel 
        isOpen={isAIPanelOpen} 
        onClose={() => setIsAIPanelOpen(false)}
        property={mockPropertyData}
      />
    </div>
  );
}
