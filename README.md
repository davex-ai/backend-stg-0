# Name Classifier API

A high-performance GET endpoint that integrates with the Genderize.io API to classify names and determine prediction confidence levels. Built for the HNG Stage 0 Backend Task.

## Features
- **External API Integration**: Real-time data fetching from Genderize.io.
- **Confidence Logic**: Intelligent classification based on probability (≥ 0.7) and sample size (≥ 100).
- **CORS Support**: Fully enabled (`Access-Control-Allow-Origin: *`) for seamless grading.
- **Fast Performance**: Sub-500ms response time (excluding external API latency).

## Technology Stack
- **Language**: Node.js
- **Framework**: Express.js
- **Deployment**: Vercel

## API Specification

### Classify Name
`GET /api/classify?name={name}`

#### Success Response (200 OK)
```json
{
  "status": "success",
  "data": {
    "name": "john",
    "gender": "male",
    "probability": 0.99,
    "sample_size": 1234,
    "is_confident": true,
    "processed_at": "2026-04-15T12:00:00Z"
  }
}
