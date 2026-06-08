export type Segment = 'Urban Starters' | 'Family Planners' | 'Value Seekers' | 'Eco Switchers';

export type Channel = 'survey' | 'interview' | 'community-feed' | 'mock-pos-sync';

export type Sentiment = 'positive' | 'neutral' | 'negative';

export interface PanelMember {
  id: string;
  segment: Segment;
  ageRange: string;
  region: string;
  household: string;
  participationScore: number;
  consentStatus: 'synthetic-demo';
}

export interface SurveyResponse {
  id: string;
  panelMemberId: string;
  segment: Segment;
  channel: Channel;
  satisfaction: number;
  purchaseIntent: number;
  priceSensitivity: number;
  sustainabilityPriority: number;
  quote: string;
  tags: string[];
  sentiment: Sentiment;
}

export interface InterviewNote {
  id: string;
  panelMemberId: string;
  segment: Segment;
  interviewer: string;
  theme: string;
  excerpt: string;
  signalStrength: number;
  sentiment: Sentiment;
}

export interface TrendSignal {
  id: string;
  label: string;
  category: 'pricing' | 'packaging' | 'channel' | 'message' | 'retention';
  mentions: number;
  weekOverWeekDelta: number;
  supportingTags: string[];
}

export interface MockIntegration {
  id: string;
  name: string;
  kind: 'survey-platform' | 'video-transcript' | 'commerce-mock' | 'community-mock';
  status: 'healthy' | 'delayed' | 'paused';
  lastSync: string;
  recordsSynced: number;
  note: string;
}

export interface ResearchDataSet {
  panelMembers: PanelMember[];
  surveyResponses: SurveyResponse[];
  interviewNotes: InterviewNote[];
  trendSignals: TrendSignal[];
  integrations: MockIntegration[];
}

export interface SegmentInsight {
  segment: Segment;
  panelSize: number;
  responseCount: number;
  avgSatisfaction: number;
  avgPurchaseIntent: number;
  avgPriceSensitivity: number;
  avgSustainabilityPriority: number;
  dominantSentiment: Sentiment;
  topTags: string[];
}

export interface Recommendation {
  id: string;
  title: string;
  rationale: string;
  priority: 'high' | 'medium' | 'low';
  relatedSegments: Segment[];
  sourceSignals: string[];
}

export interface DashboardModel {
  generatedAt: string;
  totals: {
    panelMembers: number;
    responses: number;
    interviews: number;
    healthyIntegrations: number;
  };
  segmentInsights: SegmentInsight[];
  rankedTrends: TrendSignal[];
  recommendations: Recommendation[];
  recentInterviewNotes: InterviewNote[];
  integrationDigest: MockIntegration[];
}
