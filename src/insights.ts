import type {
  DashboardModel,
  MockIntegration,
  Recommendation,
  ResearchDataSet,
  Segment,
  SegmentInsight,
  Sentiment,
  SurveyResponse,
  TrendSignal
} from './types';

const segments: Segment[] = ['Urban Starters', 'Family Planners', 'Value Seekers', 'Eco Switchers'];

export function buildDashboardModel(data: ResearchDataSet): DashboardModel {
  const segmentInsights = buildSegmentInsights(data);
  const rankedTrends = rankTrends(data.trendSignals);
  const recommendations = buildRecommendations(segmentInsights, rankedTrends);
  const recentInterviewNotes = [...data.interviewNotes].sort((a, b) => b.signalStrength - a.signalStrength);

  return {
    generatedAt: '2026-06-08T12:30:00Z',
    totals: {
      panelMembers: data.panelMembers.length,
      responses: data.surveyResponses.length,
      interviews: data.interviewNotes.length,
      healthyIntegrations: data.integrations.filter((integration) => integration.status === 'healthy').length
    },
    segmentInsights,
    rankedTrends,
    recommendations,
    recentInterviewNotes,
    integrationDigest: [...data.integrations].sort(compareIntegrationStatus)
  };
}

export function buildSegmentInsights(data: ResearchDataSet): SegmentInsight[] {
  return segments.map((segment) => {
    const responses = data.surveyResponses.filter((response) => response.segment === segment);
    const panelSize = data.panelMembers.filter((member) => member.segment === segment).length;

    return {
      segment,
      panelSize,
      responseCount: responses.length,
      avgSatisfaction: averageBy(responses, 'satisfaction'),
      avgPurchaseIntent: averageBy(responses, 'purchaseIntent'),
      avgPriceSensitivity: averageBy(responses, 'priceSensitivity'),
      avgSustainabilityPriority: averageBy(responses, 'sustainabilityPriority'),
      dominantSentiment: getDominantSentiment(responses),
      topTags: topTags(responses)
    };
  });
}

export function rankTrends(trends: TrendSignal[]): TrendSignal[] {
  return [...trends].sort((a, b) => trendScore(b) - trendScore(a));
}

export function trendScore(trend: TrendSignal): number {
  return trend.mentions * 2 + trend.weekOverWeekDelta * 3 + trend.supportingTags.length * 4;
}

export function buildRecommendations(insights: SegmentInsight[], rankedTrends: TrendSignal[]): Recommendation[] {
  const valueSeekers = requireSegment(insights, 'Value Seekers');
  const ecoSwitchers = requireSegment(insights, 'Eco Switchers');
  const urbanStarters = requireSegment(insights, 'Urban Starters');
  const familyPlanners = requireSegment(insights, 'Family Planners');

  const recommendations: Recommendation[] = [];

  if (valueSeekers.avgPriceSensitivity >= 9 || valueSeekers.avgPurchaseIntent < 6) {
    recommendations.push({
      id: 'rec-price-clarity',
      title: 'Prototype shelf and landing-page math that shows per-use savings',
      rationale:
        'Value Seekers show the highest price sensitivity and the lowest purchase intent, so unclear value is the largest adoption constraint.',
      priority: 'high',
      relatedSegments: ['Value Seekers'],
      sourceSignals: findTrendIds(rankedTrends, ['pricing'])
    });
  }

  if (ecoSwitchers.avgSustainabilityPriority >= 9) {
    recommendations.push({
      id: 'rec-impact-proof',
      title: 'Test concrete impact proof before using broad sustainability language',
      rationale:
        'Eco Switchers over-index on sustainability priority but quotes reject vague claims, creating a clear message-testing opportunity.',
      priority: 'high',
      relatedSegments: ['Eco Switchers'],
      sourceSignals: findTrendIds(rankedTrends, ['message'])
    });
  }

  if (urbanStarters.topTags.includes('space-saving')) {
    recommendations.push({
      id: 'rec-starter-kit',
      title: 'Run a small-space starter kit concept screen',
      rationale:
        'Urban Starters mention storage and trial risk together, suggesting compact packaging could increase first-purchase confidence.',
      priority: 'medium',
      relatedSegments: ['Urban Starters'],
      sourceSignals: findTrendIds(rankedTrends, ['packaging', 'channel'])
    });
  }

  if (familyPlanners.topTags.includes('planning-aid')) {
    recommendations.push({
      id: 'rec-household-reminder',
      title: 'Mock a household reminder workflow for post-purchase retention research',
      rationale:
        'Family Planners connect convenience to planning support, so reminder concepts should be validated before retention investment.',
      priority: 'medium',
      relatedSegments: ['Family Planners'],
      sourceSignals: findTrendIds(rankedTrends, ['retention'])
    });
  }

  return recommendations;
}

export function validateResearchData(data: ResearchDataSet): string[] {
  const errors: string[] = [];
  const panelIds = new Set(data.panelMembers.map((member) => member.id));

  if (data.panelMembers.length < 8) {
    errors.push('Expected at least eight synthetic panel members.');
  }

  for (const response of data.surveyResponses) {
    if (!panelIds.has(response.panelMemberId)) {
      errors.push(`Survey response ${response.id} references unknown panel member ${response.panelMemberId}.`);
    }

    for (const score of [
      response.satisfaction,
      response.purchaseIntent,
      response.priceSensitivity,
      response.sustainabilityPriority
    ]) {
      if (score < 1 || score > 10) {
        errors.push(`Survey response ${response.id} contains an out-of-range score.`);
      }
    }
  }

  for (const note of data.interviewNotes) {
    if (!panelIds.has(note.panelMemberId)) {
      errors.push(`Interview note ${note.id} references unknown panel member ${note.panelMemberId}.`);
    }

    if (note.signalStrength < 1 || note.signalStrength > 100) {
      errors.push(`Interview note ${note.id} contains an out-of-range signal strength.`);
    }
  }

  for (const integration of data.integrations) {
    if (!integration.note.toLowerCase().includes('synthetic') && !integration.note.toLowerCase().includes('local')) {
      errors.push(`Integration ${integration.id} must clearly describe mocked/local data.`);
    }
  }

  return errors;
}

function averageBy(responses: SurveyResponse[], key: keyof Pick<SurveyResponse, 'satisfaction' | 'purchaseIntent' | 'priceSensitivity' | 'sustainabilityPriority'>): number {
  if (responses.length === 0) {
    return 0;
  }

  const total = responses.reduce((sum, response) => sum + response[key], 0);
  return roundToOne(total / responses.length);
}

function getDominantSentiment(responses: SurveyResponse[]): Sentiment {
  const totals: Record<Sentiment, number> = {
    positive: 0,
    neutral: 0,
    negative: 0
  };

  for (const response of responses) {
    totals[response.sentiment] += 1;
  }

  return (Object.entries(totals) as Array<[Sentiment, number]>).sort((a, b) => b[1] - a[1])[0][0];
}

function topTags(responses: SurveyResponse[]): string[] {
  const counts = new Map<string, number>();

  for (const response of responses) {
    for (const tag of response.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 3)
    .map(([tag]) => tag);
}

function requireSegment(insights: SegmentInsight[], segment: Segment): SegmentInsight {
  const match = insights.find((insight) => insight.segment === segment);

  if (!match) {
    throw new Error(`Missing segment insight for ${segment}`);
  }

  return match;
}

function findTrendIds(trends: TrendSignal[], categories: TrendSignal['category'][]): string[] {
  return trends.filter((trend) => categories.includes(trend.category)).slice(0, 2).map((trend) => trend.id);
}

function compareIntegrationStatus(a: MockIntegration, b: MockIntegration): number {
  const order: Record<MockIntegration['status'], number> = {
    delayed: 0,
    paused: 1,
    healthy: 2
  };

  return order[a.status] - order[b.status] || a.name.localeCompare(b.name);
}

function roundToOne(value: number): number {
  return Math.round(value * 10) / 10;
}
