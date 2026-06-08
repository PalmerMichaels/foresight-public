import { describe, expect, it } from 'vitest';
import { researchData } from '../src/data/syntheticResearch';
import { validateResearchData } from '../src/insights';

describe('synthetic data quality', () => {
  it('uses only synthetic demo consent markers', () => {
    expect(researchData.panelMembers.every((member) => member.consentStatus === 'synthetic-demo')).toBe(true);
  });

  it('covers every configured segment with panelists and responses', () => {
    const segments = new Set(researchData.panelMembers.map((member) => member.segment));
    const responseSegments = new Set(researchData.surveyResponses.map((response) => response.segment));

    expect([...segments].sort()).toEqual([...responseSegments].sort());
    expect(segments.size).toBe(4);
  });

  it('passes repository validation checks', () => {
    expect(validateResearchData(researchData)).toEqual([]);
  });
});
