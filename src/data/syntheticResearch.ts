import type { ResearchDataSet } from '../types';

export const researchData: ResearchDataSet = {
  panelMembers: [
    {
      id: 'pm-101',
      segment: 'Urban Starters',
      ageRange: '24-31',
      region: 'Northeast Metro',
      household: 'single renter',
      participationScore: 86,
      consentStatus: 'synthetic-demo'
    },
    {
      id: 'pm-102',
      segment: 'Urban Starters',
      ageRange: '28-36',
      region: 'West Coast Metro',
      household: 'roommates',
      participationScore: 74,
      consentStatus: 'synthetic-demo'
    },
    {
      id: 'pm-103',
      segment: 'Urban Starters',
      ageRange: '22-29',
      region: 'Great Lakes Metro',
      household: 'single renter',
      participationScore: 91,
      consentStatus: 'synthetic-demo'
    },
    {
      id: 'pm-201',
      segment: 'Family Planners',
      ageRange: '34-43',
      region: 'Southeast Suburban',
      household: 'two adults, one child',
      participationScore: 82,
      consentStatus: 'synthetic-demo'
    },
    {
      id: 'pm-202',
      segment: 'Family Planners',
      ageRange: '37-48',
      region: 'Mountain Suburban',
      household: 'two adults, two children',
      participationScore: 77,
      consentStatus: 'synthetic-demo'
    },
    {
      id: 'pm-203',
      segment: 'Family Planners',
      ageRange: '31-39',
      region: 'Mid-Atlantic Suburban',
      household: 'two adults, one infant',
      participationScore: 88,
      consentStatus: 'synthetic-demo'
    },
    {
      id: 'pm-301',
      segment: 'Value Seekers',
      ageRange: '45-59',
      region: 'Midwest Small City',
      household: 'couple',
      participationScore: 69,
      consentStatus: 'synthetic-demo'
    },
    {
      id: 'pm-302',
      segment: 'Value Seekers',
      ageRange: '52-64',
      region: 'Southwest Rural',
      household: 'single homeowner',
      participationScore: 73,
      consentStatus: 'synthetic-demo'
    },
    {
      id: 'pm-303',
      segment: 'Value Seekers',
      ageRange: '39-50',
      region: 'Plains Suburban',
      household: 'family caregiver',
      participationScore: 71,
      consentStatus: 'synthetic-demo'
    },
    {
      id: 'pm-401',
      segment: 'Eco Switchers',
      ageRange: '29-41',
      region: 'Pacific Northwest Metro',
      household: 'couple',
      participationScore: 93,
      consentStatus: 'synthetic-demo'
    },
    {
      id: 'pm-402',
      segment: 'Eco Switchers',
      ageRange: '33-46',
      region: 'New England Suburban',
      household: 'family with pet',
      participationScore: 84,
      consentStatus: 'synthetic-demo'
    },
    {
      id: 'pm-403',
      segment: 'Eco Switchers',
      ageRange: '26-35',
      region: 'Rocky Mountain Metro',
      household: 'shared household',
      participationScore: 89,
      consentStatus: 'synthetic-demo'
    }
  ],
  surveyResponses: [
    {
      id: 'sr-001',
      panelMemberId: 'pm-101',
      segment: 'Urban Starters',
      channel: 'survey',
      satisfaction: 7,
      purchaseIntent: 8,
      priceSensitivity: 5,
      sustainabilityPriority: 6,
      quote: 'A smaller starter bundle would make trial less risky in my apartment budget.',
      tags: ['starter-bundle', 'space-saving', 'budget-fit'],
      sentiment: 'positive'
    },
    {
      id: 'sr-002',
      panelMemberId: 'pm-102',
      segment: 'Urban Starters',
      channel: 'community-feed',
      satisfaction: 6,
      purchaseIntent: 7,
      priceSensitivity: 7,
      sustainabilityPriority: 5,
      quote: 'I compare reviews first, then wait for a clear intro price.',
      tags: ['review-proof', 'intro-price', 'comparison-shop'],
      sentiment: 'neutral'
    },
    {
      id: 'sr-003',
      panelMemberId: 'pm-103',
      segment: 'Urban Starters',
      channel: 'mock-pos-sync',
      satisfaction: 8,
      purchaseIntent: 9,
      priceSensitivity: 4,
      sustainabilityPriority: 7,
      quote: 'If it arrives fast and stores neatly, I would subscribe for the convenience.',
      tags: ['fast-delivery', 'subscription', 'space-saving'],
      sentiment: 'positive'
    },
    {
      id: 'sr-004',
      panelMemberId: 'pm-201',
      segment: 'Family Planners',
      channel: 'survey',
      satisfaction: 8,
      purchaseIntent: 8,
      priceSensitivity: 6,
      sustainabilityPriority: 7,
      quote: 'The family checklist matters more than a flashy launch offer.',
      tags: ['family-checklist', 'planning-aid', 'trust-cues'],
      sentiment: 'positive'
    },
    {
      id: 'sr-005',
      panelMemberId: 'pm-202',
      segment: 'Family Planners',
      channel: 'interview',
      satisfaction: 7,
      purchaseIntent: 7,
      priceSensitivity: 7,
      sustainabilityPriority: 6,
      quote: 'I need predictable monthly costs before I add anything new.',
      tags: ['predictable-cost', 'family-budget', 'trust-cues'],
      sentiment: 'neutral'
    },
    {
      id: 'sr-006',
      panelMemberId: 'pm-203',
      segment: 'Family Planners',
      channel: 'community-feed',
      satisfaction: 9,
      purchaseIntent: 8,
      priceSensitivity: 5,
      sustainabilityPriority: 8,
      quote: 'A refill reminder and a kid-safe explainer would save me time.',
      tags: ['refill-reminder', 'kid-safe', 'planning-aid'],
      sentiment: 'positive'
    },
    {
      id: 'sr-007',
      panelMemberId: 'pm-301',
      segment: 'Value Seekers',
      channel: 'survey',
      satisfaction: 5,
      purchaseIntent: 5,
      priceSensitivity: 9,
      sustainabilityPriority: 4,
      quote: 'The regular price feels too high unless the savings are obvious.',
      tags: ['price-proof', 'savings-math', 'coupon-window'],
      sentiment: 'negative'
    },
    {
      id: 'sr-008',
      panelMemberId: 'pm-302',
      segment: 'Value Seekers',
      channel: 'mock-pos-sync',
      satisfaction: 6,
      purchaseIntent: 6,
      priceSensitivity: 8,
      sustainabilityPriority: 5,
      quote: 'Bulk packs are fine when the per-use value is printed clearly.',
      tags: ['bulk-value', 'price-proof', 'savings-math'],
      sentiment: 'neutral'
    },
    {
      id: 'sr-009',
      panelMemberId: 'pm-303',
      segment: 'Value Seekers',
      channel: 'interview',
      satisfaction: 4,
      purchaseIntent: 4,
      priceSensitivity: 10,
      sustainabilityPriority: 3,
      quote: 'I will switch only if the shelf tag makes the deal impossible to miss.',
      tags: ['shelf-clarity', 'coupon-window', 'price-proof'],
      sentiment: 'negative'
    },
    {
      id: 'sr-010',
      panelMemberId: 'pm-401',
      segment: 'Eco Switchers',
      channel: 'survey',
      satisfaction: 8,
      purchaseIntent: 9,
      priceSensitivity: 5,
      sustainabilityPriority: 10,
      quote: 'I want a traceable refill path, not a vague green claim.',
      tags: ['traceable-impact', 'refill-path', 'claim-proof'],
      sentiment: 'positive'
    },
    {
      id: 'sr-011',
      panelMemberId: 'pm-402',
      segment: 'Eco Switchers',
      channel: 'community-feed',
      satisfaction: 7,
      purchaseIntent: 8,
      priceSensitivity: 6,
      sustainabilityPriority: 9,
      quote: 'Packaging details are the first thing I scan before I consider a brand.',
      tags: ['packaging-proof', 'traceable-impact', 'claim-proof'],
      sentiment: 'positive'
    },
    {
      id: 'sr-012',
      panelMemberId: 'pm-403',
      segment: 'Eco Switchers',
      channel: 'interview',
      satisfaction: 7,
      purchaseIntent: 7,
      priceSensitivity: 6,
      sustainabilityPriority: 9,
      quote: 'I trust brands that show what changed, not brands that use greener colors.',
      tags: ['claim-proof', 'message-clarity', 'traceable-impact'],
      sentiment: 'neutral'
    }
  ],
  interviewNotes: [
    {
      id: 'in-urban-01',
      panelMemberId: 'pm-101',
      segment: 'Urban Starters',
      interviewer: 'Synthetic moderator A',
      theme: 'Trial friction',
      excerpt: 'Participant described trial as a storage decision first and a brand decision second.',
      signalStrength: 76,
      sentiment: 'positive'
    },
    {
      id: 'in-family-01',
      panelMemberId: 'pm-203',
      segment: 'Family Planners',
      interviewer: 'Synthetic moderator B',
      theme: 'Household coordination',
      excerpt: 'Participant wanted reminders that adapt to school-week routines and shared shopping lists.',
      signalStrength: 84,
      sentiment: 'positive'
    },
    {
      id: 'in-value-01',
      panelMemberId: 'pm-303',
      segment: 'Value Seekers',
      interviewer: 'Synthetic moderator C',
      theme: 'Price clarity',
      excerpt: 'Participant rejected premium framing unless the shelf message translated cost into weekly savings.',
      signalStrength: 91,
      sentiment: 'negative'
    },
    {
      id: 'in-eco-01',
      panelMemberId: 'pm-401',
      segment: 'Eco Switchers',
      interviewer: 'Synthetic moderator A',
      theme: 'Evidence over labels',
      excerpt: 'Participant asked for plain-language impact evidence and disliked generic sustainable wording.',
      signalStrength: 88,
      sentiment: 'positive'
    },
    {
      id: 'in-family-02',
      panelMemberId: 'pm-202',
      segment: 'Family Planners',
      interviewer: 'Synthetic moderator C',
      theme: 'Budget predictability',
      excerpt: 'Participant preferred a fixed bundle over mix-and-match pricing during busy months.',
      signalStrength: 73,
      sentiment: 'neutral'
    }
  ],
  trendSignals: [
    {
      id: 'trend-001',
      label: 'Proof-backed savings messages outperform broad discounts',
      category: 'pricing',
      mentions: 41,
      weekOverWeekDelta: 18,
      supportingTags: ['price-proof', 'savings-math', 'shelf-clarity']
    },
    {
      id: 'trend-002',
      label: 'Small-space starter kits reduce trial anxiety',
      category: 'packaging',
      mentions: 33,
      weekOverWeekDelta: 12,
      supportingTags: ['starter-bundle', 'space-saving', 'fast-delivery']
    },
    {
      id: 'trend-003',
      label: 'Impact evidence needs to be concrete and traceable',
      category: 'message',
      mentions: 38,
      weekOverWeekDelta: 21,
      supportingTags: ['traceable-impact', 'claim-proof', 'packaging-proof']
    },
    {
      id: 'trend-004',
      label: 'Household reminders create perceived value after first purchase',
      category: 'retention',
      mentions: 29,
      weekOverWeekDelta: 9,
      supportingTags: ['refill-reminder', 'planning-aid', 'family-checklist']
    },
    {
      id: 'trend-005',
      label: 'Review proof matters before subscription commitment',
      category: 'channel',
      mentions: 24,
      weekOverWeekDelta: 6,
      supportingTags: ['review-proof', 'subscription', 'comparison-shop']
    }
  ],
  integrations: [
    {
      id: 'mock-survey',
      name: 'Mock survey intake',
      kind: 'survey-platform',
      status: 'healthy',
      lastSync: '2026-06-08T12:20:00Z',
      recordsSynced: 128,
      note: 'Local fixture simulating survey import cadence.'
    },
    {
      id: 'mock-transcripts',
      name: 'Mock interview transcript parser',
      kind: 'video-transcript',
      status: 'healthy',
      lastSync: '2026-06-08T11:45:00Z',
      recordsSynced: 18,
      note: 'Synthetic interview snippets generated for demo analysis.'
    },
    {
      id: 'mock-commerce',
      name: 'Mock commerce pulse',
      kind: 'commerce-mock',
      status: 'delayed',
      lastSync: '2026-06-07T21:15:00Z',
      recordsSynced: 64,
      note: 'Local-only transaction summary fixture; no real commerce data.'
    },
    {
      id: 'mock-community',
      name: 'Mock community feed',
      kind: 'community-mock',
      status: 'healthy',
      lastSync: '2026-06-08T12:05:00Z',
      recordsSynced: 52,
      note: 'Synthetic discussion tags and quotes for qualitative context.'
    }
  ]
};
