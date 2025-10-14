# Challenge Problem

Information about a real estate property is often scattered, inconsistent, or incomplete, making it hard for buyers to see the comprehensive picture before purchasing a home. We want a feature that turns this landscape into a clear, reliable brief so people can make confident property decisions. Your task is to design and implement this feature end-to-end

## Approach

The core idea is to move beyond simply listing data points. Instead, you'll synthesize and score the data, providing a single, easily digestible metric of data health and completeness.

Feature Name: The Property Synthesis Score

This score wouldn't be about the quality of the home (e.g., condition, price), but the quality and clarity of the information available about the home.

### The Goal:

To answer the buyer's unspoken question: "Do I have a complete, reliable picture of this property, or am I missing something critical?"

### The Data:

You'll need to source data from various public sources, including:

- Official records (Property tax records, GIS, etc.)
- Listing Data (MLS, Zillow, Redfin, etc.)
- Environmental/Local Data (school districts, crime rates, etc.)


## This MVP:

It's small, we only have 2h. We're comparing three things, the data from mls, the data from zillow and the data from the taxing records.

### This case: 

We'll have a imaginary situation where the indvidual owner remodeled the property, obviously we won't see it ont he MLS since those are only updated by professional retailor. But we'll see it on zillow and the taxing records.

## Foreseeable obstacles

MLS is the most important data source. but it's expensive to get the data. https://www.reddit.com/r/RealEstateTechnology/comments/1mtoh69/recommendations_for_inexpensive_but_reliable/

Official records are free but it's not easy to get the data because each local government has their idea of disign their website. But if we can have a sufficient AI agent, we can get  the data from the website.

