import { NextResponse } from 'next/server';

// Mock data generator for realistic business metrics
function generateMockTimeSeries() {
  const today = new Date();
  const timeSeries = Array.from({ length: 30 }, (_, i) => {
    const date = new Date(today);
    date.setDate(date.getDate() - (29 - i));

    // Create realistic trends with some randomness
    const baseRevenue = 35000 + i * 500;
    const baseSales = 350 + i * 5;

    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      revenue: Math.floor(baseRevenue + (Math.random() - 0.5) * 10000),
      sales: Math.floor(baseSales + (Math.random() - 0.5) * 50),
    };
  });

  return timeSeries;
}

function generateForecast() {
  const today = new Date();
  const forecast = Array.from({ length: 30 }, (_, i) => {
    const date = new Date(today);
    date.setDate(date.getDate() + (i + 1));

    // LSTM-style trend prediction
    const baseRevenue = 65000 + i * 300;

    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      predicted: Math.floor(baseRevenue + (Math.random() - 0.5) * 8000),
    };
  });

  return forecast;
}

function detectAnomalies() {
  const anomalies = [
    {
      id: '1',
      title: 'Unusual Revenue Spike',
      description: 'Revenue increased by 45% in the last 24 hours, significantly above normal patterns',
      severity: 'medium' as const,
      metric: 'Revenue',
      value: '$85,420',
      timestamp: '2 hours ago',
    },
    {
      id: '2',
      title: 'Low Conversion Rate',
      description: 'Conversion rate dropped 28% below the predicted threshold',
      severity: 'high' as const,
      metric: 'Conversion',
      value: '2.1%',
      timestamp: '4 hours ago',
    },
    {
      id: '3',
      title: 'Unusual Traffic Pattern',
      description: 'Customer acquisition cost increased by 15% during peak hours',
      severity: 'low' as const,
      metric: 'CAC',
      value: '$18.50',
      timestamp: '1 hour ago',
    },
  ];

  return anomalies;
}

function generatePredictions() {
  return [
    {
      id: '1',
      title: 'Revenue Forecast',
      prediction: '$1.8M',
      confidence: 87,
      timeframe: 'Next 30 days',
      details: 'LSTM model predicts steady growth with 12.5% increase based on historical trends and seasonal patterns',
    },
    {
      id: '2',
      title: 'Customer Growth',
      prediction: '+2,400 users',
      confidence: 82,
      timeframe: 'Next 30 days',
      details: 'Current velocity suggests 8.3% growth rate maintaining steady trajectory with slight acceleration',
    },
    {
      id: '3',
      title: 'Peak Sales Period',
      prediction: 'Day 18-22',
      confidence: 79,
      timeframe: 'Next 30 days',
      details: 'Pattern recognition identifies mid-month peak similar to historical seasonal trends',
    },
  ];
}

export async function GET() {
  try {
    // Simulate API delay (remove in production)
    await new Promise((resolve) => setTimeout(resolve, 500));

    const timeSeries = generateMockTimeSeries();
    const forecast = generateForecast();
    const anomalies = detectAnomalies();
    const predictions = generatePredictions();

    // Calculate current metrics from time series
    const latestData = timeSeries[timeSeries.length - 1];

    const response = {
      metrics: {
        revenue: 1_250_000,
        sales: 12_500,
        customers: 8_450,
        growth: 24.5,
      },
      timeSeries,
      forecast,
      anomalies,
      predictions,
      lastUpdated: new Date().toISOString(),
      modelAccuracy: {
        forecasting: 0.87,
        anomalyDetection: 0.92,
        patternRecognition: 0.85,
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('[v0] Analytics API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch analytics' },
      { status: 500 }
    );
  }
}

// For real-time updates via polling
export const dynamic = 'force-dynamic';
