# Sustainability Compliance Intelligence Dashboard

A comprehensive Next.js application for monitoring and managing sustainability compliance across global manufacturing facilities.

## Features

- **Executive Dashboard**: Global ESG scores, compliance metrics, and KPI tracking
- **Facility Performance**: Detailed view of all 50 manufacturing facilities with sorting/filtering
- **Risk Intelligence**: Real-time alerts and red/green flags for compliance monitoring
- **Board Initiatives**: Track sustainability initiatives and board approval status
- **ESG Goals**: Monitor progress toward environmental, social, and governance targets
- **Compliance Engine**: Rule-based automated compliance monitoring system

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **Charts**: Recharts
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+
- npm

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment on Render

1. Push to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo
4. Set:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Node Version**: 18

## Routes

| Route | Page |
|-------|------|
| `/` | Executive Dashboard |
| `/facilities` | Facility Performance |
| `/alerts` | Risk Intelligence |
| `/board` | Board Initiatives |
| `/goals` | ESG Goals |
| `/compliance` | Compliance Engine |
