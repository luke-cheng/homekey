import { GoogleGenAI, Type } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function POST(request: NextRequest) {
  try {
    const { property, sources, discrepancies, userQuestion } = await request.json();

    const prompt = `
You are a real estate AI assistant analyzing property data from multiple sources. 

Property Information:
- Address: ${property.address}, ${property.city}, ${property.state}
- Bedrooms: ${property.bedrooms}, Bathrooms: ${property.bathrooms}
- Square Feet: ${property.squareFeet.toLocaleString()}
- Year Built: ${property.yearBuilt}
- Description: ${property.description}

Source Data:
- Zillow: $${sources.zillow.estimatedValue.toLocaleString()} (${sources.zillow.confidence}% confidence, ${sources.zillow.marketTrend} trend, Property Type: ${sources.zillow.propertyType || 'Not specified'})
- Realtor.com: $${sources.realtor.estimatedValue.toLocaleString()} (${sources.realtor.confidence}% confidence, ${sources.realtor.marketTrend} trend, Property Type: ${sources.realtor.propertyType || 'Not specified'})
- Redfin: $${sources.redfin.estimatedValue.toLocaleString()} (${sources.redfin.confidence}% confidence, ${sources.redfin.marketTrend} trend, Property Type: ${sources.redfin.propertyType || 'Not specified'})

Discrepancies Detected:
- Estimated Value: ${discrepancies.discrepancies.estimatedValue ? 'Yes' : 'No'}
- Price per Sq Ft: ${discrepancies.discrepancies.pricePerSqFt ? 'Yes' : 'No'}
- Market Trend: ${discrepancies.discrepancies.marketTrend ? 'Yes' : 'No'}
- Property Type: ${discrepancies.discrepancies.propertyType ? 'Yes' : 'No'}
- Max Deviation: $${discrepancies.maxDeviation.toLocaleString()}

User Question: ${userQuestion}

Please provide a helpful, analytical response about this property. Pay special attention to the property type discrepancy - this property appears to be a converted multi-family home where some sources (like Redfin/MLS) still show it as single-family while others (Zillow, Realtor.com) show it as multi-family. This is a common issue when properties are converted but MLS records aren't updated.

If there are discrepancies, explain what might cause them and which sources might be most reliable. Always suggest relevant source URLs for the user to explore further.
`;

    const response = await genAI.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            message: {
              type: Type.STRING,
              description: "Detailed analytical response about the property and discrepancies"
            },
            sources: {
              type: Type.ARRAY,
              description: "Recommended sources with explanations",
              items: {
                type: Type.OBJECT,
                properties: {
                  name: {
                    type: Type.STRING,
                    description: "Name of the source platform"
                  },
                  url: {
                    type: Type.STRING,
                    description: "URL to the property on this platform"
                  },
                  reason: {
                    type: Type.STRING,
                    description: "Why this source is relevant or recommended"
                  }
                },
                propertyOrdering: ["name", "url", "reason"]
              }
            }
          },
          propertyOrdering: ["message", "sources"]
        }
      }
    });

    const aiResponse = JSON.parse(response.text || '{}');

    return NextResponse.json(aiResponse);
  } catch (error) {
    console.error('AI Agent Error:', error);
    return NextResponse.json(
      {
        message: 'I apologize, but I encountered an error while processing your request. Please try again.',
        sources: []
      },
      { status: 500 }
    );
  }
}