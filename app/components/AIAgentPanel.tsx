'use client';

import { useState } from 'react';
import { PropertyData } from '../data/mockData';
import { detectDiscrepancies } from '../data/mockData';

interface AIAgentPanelProps {
  isOpen: boolean;
  onClose: () => void;
  property: PropertyData;
}

interface AIResponse {
  message: string;
  sources: Array<{
    name: string;
    url: string;
    reason: string;
  }>;
}

export default function AIAgentPanel({ isOpen, onClose, property }: AIAgentPanelProps) {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState<AIResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    setIsLoading(true);
    setResponse(null);

    try {
      const discrepancies = detectDiscrepancies(property);
      
      // Prepare context for the AI
      const context = {
        property: {
          address: property.address,
          city: property.city,
          state: property.state,
          bedrooms: property.bedrooms,
          bathrooms: property.bathrooms,
          squareFeet: property.squareFeet,
          yearBuilt: property.yearBuilt,
        },
        sources: property.sources,
        discrepancies: discrepancies,
        userQuestion: question
      };

      const res = await fetch('/api/ai-agent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(context),
      });

      if (!res.ok) {
        throw new Error('Failed to get AI response');
      }

      const aiResponse = await res.json();
      setResponse(aiResponse);
    } catch (error) {
      console.error('Error:', error);
      setResponse({
        message: 'Sorry, I encountered an error while processing your request. Please try again.',
        sources: []
      });
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedQuestions = [
    "What are the main discrepancies between the property estimates?",
    "Which source has the most reliable data for this property?",
    "What factors might explain the price differences?",
    "How does this property compare to the local market?",
    "What should I know about the neighborhood?"
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      
      <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">AI Property Assistant</h2>
              <p className="text-sm text-gray-600">Ask questions about this property</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* Suggested Questions */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Suggested Questions</h3>
              <div className="space-y-2">
                {suggestedQuestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => setQuestion(suggestion)}
                    className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm text-gray-700 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            {/* Question Form */}
            <form onSubmit={handleSubmit} className="mb-6">
              <div className="space-y-4">
                <div>
                  <label htmlFor="question" className="block text-sm font-medium text-gray-700 mb-2">
                    Ask a question about this property
                  </label>
                  <textarea
                    id="question"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., What are the main differences between the property estimates?"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!question.trim() || isLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-md transition-colors"
                >
                  {isLoading ? 'Analyzing...' : 'Ask AI Assistant'}
                </button>
              </div>
            </form>

            {/* Response */}
            {response && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="text-sm font-medium text-blue-900 mb-2">AI Response</h3>
                <p className="text-sm text-blue-800 mb-4 whitespace-pre-wrap">{response.message}</p>
                
                {response.sources.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-blue-900 mb-2">Recommended Sources</h4>
                    <div className="space-y-2">
                      {response.sources.map((source, index) => (
                        <a
                          key={index}
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block p-3 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                        >
                          <div className="font-medium text-blue-900">{source.name}</div>
                          <div className="text-sm text-blue-700">{source.reason}</div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
