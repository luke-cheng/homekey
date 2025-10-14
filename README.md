# HomeKey - Property Data Synthesis MVP

A 2-hour MVP demonstrating cross-comparison of property data from multiple sources to identify discrepancies and provide AI-powered insights.

## MVP Approach

### Cross-Reference Strategy

Instead of relying on single data sources, we compare three key sources:

1. **Official Tax Records** (Ground Truth)

   - Government property records
   - Reliable but may not reflect recent changes

2. **MLS Data** (Professional)

   - Real estate professional listings
   - High accuracy but only for active listings

3. **Owner-Updated Platforms** (Current Reality)
   - Zillow, Realtor.com owner updates
   - Current but potentially biased

### Demo Scenario

Shows a realistic property conversion case:

- **Tax Records**: Original single-family classification
- **MLS**: Still shows outdated single-family status
- **Owner Updates**: Current multi-family conversion
- **Result**: Clear discrepancy highlighting with AI explanation

## What's Implemented (2 Hours)

### Core Features

- **Property Dashboard**: Zillow-inspired layout with property header, stats, and details
- **Multi-Source Comparison**: Mock data from Zillow, Realtor.com, and Redfin
- **Discrepancy Detection**: Automatic flagging of data inconsistencies with red highlighting
- **Interactive Tooltips**: Hover effects showing detailed source comparisons
- **AI Agent Panel**: Side panel with Gemini API integration for property insights
- **Property Type Discrepancy**: Demo scenario showing single-family vs multi-family conversion
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS

### Technical Implementation

- **Next.js 15** with App Router and TypeScript
- **Structured AI Responses** using Google Gemini API with JSON schema
- **Mock Data Structure** with realistic property conversion scenario
- **Component Architecture** with reusable StatCard, PropertyHeader, etc.
- **Error Handling** for AI API failures
- **Smooth Animations** and hover effects

### Demo Data

- **Property**: 123 Maple Street, San Francisco (converted multi-family home)
- **Discrepancies**: Property type, estimated values, market trends
- **AI Context**: Content-aware prompts including discrepancy analysis

### Trade-offs

#### Advantages

- Identifies data quality issues early
- Reduces single-source bias
- Provides comprehensive property picture
- AI explains discrepancies intelligently

#### Limitations (2h MVP)

- All data is mocked for demo purposes
- No database or real-time data integration
- Limited to basic discrepancy detection
- No user accounts or persistence
- Simple threshold-based algorithms

## With More Time (2-3 months)

### Data Integration

- **Real MLS API** connections where available
- **Property tax records** via AI web scraping (each county has different systems)
- **Building permits** and inspection records
- **School district** and zoning data

### Advanced Features

- **Machine learning** for smarter discrepancy detection
- **Historical tracking** of property changes over time
- **Neighborhood analysis** comparing similar properties
- **User accounts** with saved properties and alerts
- **Professional tools** for real estate agents

### Technical Improvements

- **Database design** for property data storage
- **Real-time data** synchronization
- **Caching layer** for API performance
- **Mobile app** for on-the-go property analysis

## 🛠️ Current Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **AI**: Google Gemini API with structured output, Cursor for coding
- **Data**: Mock data with realistic property conversion scenario
- **Styling**: Tailwind CSS 4

## 🎯 Success Metrics

- **Discrepancy Detection**: Accuracy of automated flagging
- **AI Response Quality**: User satisfaction with explanations
- **Data Completeness**: Coverage across property attributes
- **User Engagement**: Time spent analyzing properties

---

**Note**: This is a 2-hour MVP using mock data. Production would require data partnerships and compliance with real estate regulations.

## How to run

### Prerequisites

- Node.js (recommended: 18 or later)
- npm (this repo uses npm scripts)
- A Google Cloud / GenAI API key or service account credentials with access to Gemini. This project uses the official `@google/genai` SDK.

It's free with any google account @see https://ai.google.dev/gemini-api/docs

### Environment variables

Rename `example .env` to `.env`. Then paste your API string after the `=`.

### Install dependencies

Run:

```bash
npm install
```

### Run in development

Start the Next.js dev server (this repo uses Turbopack by default):

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Troubleshooting

- Permission / auth errors: ensure your API key or service account has access to the GenAI API and that `GOOGLE_APPLICATION_CREDENTIALS` points to a readable JSON file.
- CORS / client-side leaks: do not place API keys in client code; use server API routes instead.
- If you can't access Gemini, the UI will still show demo data; the AI panel will indicate when the real API is not available.
