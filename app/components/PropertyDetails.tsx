'use client';

import { PropertyData } from '../data/mockData';

interface PropertyDetailsProps {
  property: PropertyData;
}

export default function PropertyDetails({ property }: PropertyDetailsProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Property Details</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
          <dl className="space-y-3">
            <div className="flex justify-between">
              <dt className="text-sm text-gray-600">Property Type</dt>
              <dd className="text-sm font-medium text-gray-900">{property.propertyType}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm text-gray-600">Bedrooms</dt>
              <dd className="text-sm font-medium text-gray-900">{property.bedrooms}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm text-gray-600">Bathrooms</dt>
              <dd className="text-sm font-medium text-gray-900">{property.bathrooms}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm text-gray-600">Square Feet</dt>
              <dd className="text-sm font-medium text-gray-900">{property.squareFeet.toLocaleString()}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm text-gray-600">Lot Size</dt>
              <dd className="text-sm font-medium text-gray-900">{property.lotSize} acres</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm text-gray-600">Year Built</dt>
              <dd className="text-sm font-medium text-gray-900">{property.yearBuilt}</dd>
            </div>
          </dl>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Market Insights</h3>
          <dl className="space-y-3">
            <div className="flex justify-between">
              <dt className="text-sm text-gray-600">Average Confidence</dt>
              <dd className="text-sm font-medium text-gray-900">
                {Math.round((property.sources.zillow.confidence + property.sources.realtor.confidence + property.sources.redfin.confidence) / 3)}%
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm text-gray-600">Market Trends</dt>
              <dd className="text-sm font-medium text-gray-900">
                {property.sources.zillow.marketTrend === property.sources.realtor.marketTrend && 
                 property.sources.zillow.marketTrend === property.sources.redfin.marketTrend
                  ? property.sources.zillow.marketTrend.charAt(0).toUpperCase() + property.sources.zillow.marketTrend.slice(1)
                  : 'Mixed'
                }
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm text-gray-600">Avg Days on Market</dt>
              <dd className="text-sm font-medium text-gray-900">
                {Math.round((
                  (property.sources.zillow.additionalData?.daysOnMarket || 0) +
                  (property.sources.realtor.additionalData?.daysOnMarket || 0) +
                  (property.sources.redfin.additionalData?.daysOnMarket || 0)
                ) / 3)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm text-gray-600">Avg Walk Score</dt>
              <dd className="text-sm font-medium text-gray-900">
                {Math.round((
                  (property.sources.zillow.additionalData?.walkScore || 0) +
                  (property.sources.realtor.additionalData?.walkScore || 0) +
                  (property.sources.redfin.additionalData?.walkScore || 0)
                ) / 3)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm text-gray-600">Avg Transit Score</dt>
              <dd className="text-sm font-medium text-gray-900">
                {Math.round((
                  (property.sources.zillow.additionalData?.transitScore || 0) +
                  (property.sources.realtor.additionalData?.transitScore || 0) +
                  (property.sources.redfin.additionalData?.transitScore || 0)
                ) / 3)}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Price History</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-blue-900">Zillow</h4>
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            </div>
            <div className="space-y-1">
              {property.sources.zillow.additionalData?.priceHistory?.map((price, index) => (
                <div key={index} className="text-sm text-blue-700">
                  ${price.toLocaleString()}
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-green-900">Realtor.com</h4>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <div className="space-y-1">
              {property.sources.realtor.additionalData?.priceHistory?.map((price, index) => (
                <div key={index} className="text-sm text-green-700">
                  ${price.toLocaleString()}
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-purple-900">Redfin</h4>
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            </div>
            <div className="space-y-1">
              {property.sources.redfin.additionalData?.priceHistory?.map((price, index) => (
                <div key={index} className="text-sm text-purple-700">
                  ${price.toLocaleString()}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
