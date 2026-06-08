import { describe, expect, it } from 'vitest';
import { researchData } from '../src/data/syntheticResearch';
import { buildDashboardModel, rankTrends, trendScore, validateResearchData } from '../src/insights';

describe('consumer insights analysis', () => {
  it('validates the bundled synthetic research fixtures', () => {
    expect(validateResearchData(researchData)).toEqual([]);
  });

  it('builds deterministic segment readouts', () => {
    const model = buildDashboardModel(researchData);
    const valueSeekers = model.segmentInsights.find((insight) => insight.segment === 'Value Seekers');
    const ecoSwitchers = model.segmentInsights.find((insight) => insight.segment === 'Eco Switchers');

    expect(model.totals).toEqual({
      panelMembers: 12,
      responses: 12,
      interviews: 5,
      healthyIntegrations: 3
    });
    expect(valueSeekers?.avgPriceSensitivity).toBe(9);
    expect(valueSeekers?.dominantSentiment).toBe('negative');
    expect(ecoSwitchers?.avgSustainabilityPriority).toBe(9.3);
  });

  it('ranks trends by mentions, momentum, and tag coverage', () => {
    const ranked = rankTrends(researchData.trendSignals);

    expect(ranked[0].id).toBe('trend-003');
    expect(trendScore(ranked[0])).toBeGreaterThan(trendScore(ranked[ranked.length - 1]));
  });

  it('turns high-signal patterns into research recommendations', () => {
    const model = buildDashboardModel(researchData);

    expect(model.recommendations.map((recommendation) => recommendation.id)).toEqual([
      'rec-price-clarity',
      'rec-impact-proof',
      'rec-starter-kit',
      'rec-household-reminder'
    ]);
    expect(model.recommendations[0].priority).toBe('high');
  });
});
