export interface PropertyData {
  id: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  lotSize: number;
  yearBuilt: number;
  description: string;
  images: string[];
  
  // Three data sources for comparison
  sources: {
    zillow: PropertySource;
    realtor: PropertySource;
    redfin: PropertySource;
  };
}

export interface PropertySource {
  estimatedValue: number;
  pricePerSqFt: number;
  marketTrend: 'up' | 'down' | 'stable';
  lastUpdated: string;
  confidence: number;
  url: string;
  propertyType?: string; // Different sources may show different property types
  additionalData?: {
    daysOnMarket?: number;
    priceHistory?: number[];
    neighborhoodScore?: number;
    walkScore?: number;
    transitScore?: number;
  };
}

export const mockPropertyData: PropertyData = {
  id: '1',
  address: '123 Maple Street',
  city: 'San Francisco',
  state: 'CA',
  zipCode: '94102',
  propertyType: 'Single Family Home (Converted to Multi-Family)',
  bedrooms: 4,
  bathrooms: 3,
  squareFeet: 2400,
  lotSize: 0.25,
  yearBuilt: 1985,
  description: 'Beautiful Victorian-style home originally built as a single family residence, now converted to a multi-family property. Features original hardwood floors, updated kitchen, and a spacious backyard. The conversion includes separate entrances and utilities for multiple units while maintaining the historic character.',
  images: [
    '/api/placeholder/800/600',
    '/api/placeholder/800/600',
    '/api/placeholder/800/600',
    '/api/placeholder/800/600'
  ],
  
  sources: {
    zillow: {
      estimatedValue: 1250000,
      pricePerSqFt: 520,
      marketTrend: 'up',
      lastUpdated: '2024-01-15',
      confidence: 95,
      url: 'https://zillow.com/property/123-maple-street',
      propertyType: 'Multi-Family Home', // Shows as multi-family (updated)
      additionalData: {
        daysOnMarket: 15,
        priceHistory: [1200000, 1220000, 1250000],
        neighborhoodScore: 85,
        walkScore: 90,
        transitScore: 90
      }
    },
    realtor: {
      estimatedValue: 1280000,
      pricePerSqFt: 530,
      marketTrend: 'up',
      lastUpdated: '2024-01-14',
      confidence: 92,
      url: 'https://realtor.com/property/123-maple-street',
      propertyType: 'Multi-Family Home', // Shows as multi-family (updated)
      additionalData: {
        daysOnMarket: 12,
        priceHistory: [1250000, 1270000, 1280000],
        neighborhoodScore: 88,
        walkScore: 90,
        transitScore: 90
      }
    },
    redfin: {
      estimatedValue: 1240000,
      pricePerSqFt: 520,
      marketTrend: 'stable',
      lastUpdated: '2024-01-13',
      confidence: 90,
      url: 'https://redfin.com/property/123-maple-street',
      propertyType: 'Single Family Home', // Still shows as single family (outdated MLS data)
      additionalData: {
        daysOnMarket: 18,
        priceHistory: [1180000, 1210000, 1240000],
        neighborhoodScore: 85,
        walkScore: 90,
        transitScore: 85
      }
    }
  }
};

// Helper function to detect discrepancies
export function detectDiscrepancies(property: PropertyData) {
  const { zillow, realtor, redfin } = property.sources;
  const values = [zillow.estimatedValue, realtor.estimatedValue, redfin.estimatedValue];
  const avgValue = values.reduce((a, b) => a + b, 0) / values.length;
  const maxDeviation = Math.max(...values.map(v => Math.abs(v - avgValue)));
  const threshold = avgValue * 0.05; // 5% threshold

  return {
    hasDiscrepancy: maxDeviation > threshold,
    averageValue: avgValue,
    maxDeviation,
    discrepancies: {
      estimatedValue: maxDeviation > threshold,
      pricePerSqFt: Math.abs(zillow.pricePerSqFt - realtor.pricePerSqFt) > 20 || 
                   Math.abs(zillow.pricePerSqFt - redfin.pricePerSqFt) > 20 ||
                   Math.abs(realtor.pricePerSqFt - redfin.pricePerSqFt) > 20,
      marketTrend: zillow.marketTrend !== realtor.marketTrend || 
                  zillow.marketTrend !== redfin.marketTrend ||
                  realtor.marketTrend !== redfin.marketTrend,
      propertyType: (zillow.propertyType !== realtor.propertyType) ||
                   (zillow.propertyType !== redfin.propertyType) ||
                   (realtor.propertyType !== redfin.propertyType)
    }
  };
}
