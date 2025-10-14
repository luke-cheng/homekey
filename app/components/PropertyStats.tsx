'use client';

import { PropertyData } from '../data/mockData';
import { detectDiscrepancies } from '../data/mockData';
import StatCard from './StatCard';

interface PropertyStatsProps {
  property: PropertyData;
}

export default function PropertyStats({ property }: PropertyStatsProps) {
  const discrepancies = detectDiscrepancies(property);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Property Analysis</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Estimated Value"
          sources={[
            { name: 'Zillow', value: property.sources.zillow.estimatedValue, url: property.sources.zillow.url },
            { name: 'Realtor.com', value: property.sources.realtor.estimatedValue, url: property.sources.realtor.url },
            { name: 'Redfin', value: property.sources.redfin.estimatedValue, url: property.sources.redfin.url }
          ]}
          hasDiscrepancy={discrepancies.discrepancies.estimatedValue}
          format="currency"
        />
        
        <StatCard
          title="Price per Sq Ft"
          sources={[
            { name: 'Zillow', value: property.sources.zillow.pricePerSqFt, url: property.sources.zillow.url },
            { name: 'Realtor.com', value: property.sources.realtor.pricePerSqFt, url: property.sources.realtor.url },
            { name: 'Redfin', value: property.sources.redfin.pricePerSqFt, url: property.sources.redfin.url }
          ]}
          hasDiscrepancy={discrepancies.discrepancies.pricePerSqFt}
          format="currency"
        />
        
        <StatCard
          title="Market Trend"
          sources={[
            { name: 'Zillow', value: property.sources.zillow.marketTrend, url: property.sources.zillow.url },
            { name: 'Realtor.com', value: property.sources.realtor.marketTrend, url: property.sources.realtor.url },
            { name: 'Redfin', value: property.sources.redfin.marketTrend, url: property.sources.redfin.url }
          ]}
          hasDiscrepancy={discrepancies.discrepancies.marketTrend}
          format="trend"
        />
        
        <StatCard
          title="Confidence Score"
          sources={[
            { name: 'Zillow', value: property.sources.zillow.confidence, url: property.sources.zillow.url },
            { name: 'Realtor.com', value: property.sources.realtor.confidence, url: property.sources.realtor.url },
            { name: 'Redfin', value: property.sources.redfin.confidence, url: property.sources.redfin.url }
          ]}
          hasDiscrepancy={false}
          format="percentage"
        />
        
        <StatCard
          title="Days on Market"
          sources={[
            { name: 'Zillow', value: property.sources.zillow.additionalData?.daysOnMarket || 0, url: property.sources.zillow.url },
            { name: 'Realtor.com', value: property.sources.realtor.additionalData?.daysOnMarket || 0, url: property.sources.realtor.url },
            { name: 'Redfin', value: property.sources.redfin.additionalData?.daysOnMarket || 0, url: property.sources.redfin.url }
          ]}
          hasDiscrepancy={false}
          format="number"
        />
        
        <StatCard
          title="Property Type"
          sources={[
            { name: 'Zillow', value: property.sources.zillow.propertyType || 'Unknown', url: property.sources.zillow.url },
            { name: 'Realtor.com', value: property.sources.realtor.propertyType || 'Unknown', url: property.sources.realtor.url },
            { name: 'Redfin', value: property.sources.redfin.propertyType || 'Unknown', url: property.sources.redfin.url }
          ]}
          hasDiscrepancy={discrepancies.discrepancies.propertyType}
          format="text"
        />
        
        <StatCard
          title="Walk Score"
          sources={[
            { name: 'Zillow', value: property.sources.zillow.additionalData?.walkScore || 0, url: property.sources.zillow.url },
            { name: 'Realtor.com', value: property.sources.realtor.additionalData?.walkScore || 0, url: property.sources.realtor.url },
            { name: 'Redfin', value: property.sources.redfin.additionalData?.walkScore || 0, url: property.sources.redfin.url }
          ]}
          hasDiscrepancy={false}
          format="number"
        />
      </div>
    </div>
  );
}
