'use client';

import { PropertyData } from '../data/mockData';
import { detectDiscrepancies } from '../data/mockData';
import PlaceholderImage from './PlaceholderImage';

interface PropertyHeaderProps {
  property: PropertyData;
}

export default function PropertyHeader({ property }: PropertyHeaderProps) {
  const discrepancies = detectDiscrepancies(property);
  const avgValue = Math.round(discrepancies.averageValue);

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Property Images */}
          <div className="space-y-4">
            <div className="aspect-video rounded-lg overflow-hidden">
              <PlaceholderImage 
                width={800} 
                height={450} 
                alt={property.address}
                className="w-full h-full"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {property.images.slice(1, 4).map((image, index) => (
                <div key={index} className="aspect-video rounded-md overflow-hidden">
                  <PlaceholderImage 
                    width={200} 
                    height={113} 
                    alt={`${property.address} view ${index + 2}`}
                    className="w-full h-full"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Property Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {property.address}
              </h1>
              <p className="text-lg text-gray-600 mb-4">
                {property.city}, {property.state} {property.zipCode}
              </p>
              <p className="text-gray-700 leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{property.bedrooms}</div>
                <div className="text-sm text-gray-600">Bedrooms</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{property.bathrooms}</div>
                <div className="text-sm text-gray-600">Bathrooms</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{property.squareFeet.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Sq Ft</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{property.yearBuilt}</div>
                <div className="text-sm text-gray-600">Year Built</div>
              </div>
            </div>

            {/* Estimated Value with Discrepancy Alert */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-blue-900">Estimated Value</h3>
                {discrepancies.hasDiscrepancy && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    Discrepancy Detected
                  </span>
                )}
              </div>
              <div className={`text-3xl font-bold ${discrepancies.hasDiscrepancy ? 'text-red-600' : 'text-blue-900'}`}>
                ${avgValue.toLocaleString()}
              </div>
              <p className="text-sm text-blue-700 mt-1">
                Average of {Object.keys(property.sources).length} sources
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
