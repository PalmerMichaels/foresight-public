import './styles.css';
import { researchData } from './data/syntheticResearch';
import { buildDashboardModel, trendScore, validateResearchData } from './insights';
import type { DashboardModel, Recommendation, SegmentInsight, TrendSignal } from './types';

const model = buildDashboardModel(researchData);
const validationErrors = validateResearchData(researchData);
const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('Missing app root element.');
}

app.innerHTML = renderDashboard(model, validationErrors);

function renderDashboard(dashboard: DashboardModel, validationMessages: string[]): string {
  return `
    <main class="shell">
      <section class="hero panel">
        <div>
          <p class="eyebrow">Clean-room public concept demo</p>
          <h1>Consumer Signals Studio</h1>
          <p class="lede">
            A synthetic research workspace for reviewing panel coverage, survey/interview signals,
            trend momentum, and recommended next research moves.
          </p>
        </div>
        <div class="hero-card" aria-label="Generation summary">
          <span>Generated</span>
          <strong>${formatDate(dashboard.generatedAt)}</strong>
          <small>Local fixture analysis only</small>
        </div>
      </section>

      <section class="disclaimer" aria-label="Clean-room disclaimer">
        <strong>Disclaimer:</strong> This is a non-regulated clean-room demo using only synthetic consumer research data,
        mocked local integrations, and original UI/logic. It is not market research advice, not a production analytics system,
        and does not include proprietary code, private data, third-party credentials, or external data access.
      </section>

      ${renderValidationStatus(validationMessages)}

      <section class="metric-grid" aria-label="Research totals">
        ${metricCard('Panel members', dashboard.totals.panelMembers.toString(), 'Synthetic respondents')}
        ${metricCard('Responses', dashboard.totals.responses.toString(), 'Survey/community/mock feed')}
        ${metricCard('Interviews', dashboard.totals.interviews.toString(), 'Moderated note fixtures')}
        ${metricCard('Healthy mocks', `${dashboard.totals.healthyIntegrations}/${dashboard.integrationDigest.length}`, 'Local integration status')}
      </section>

      <section class="content-grid">
        <article class="panel span-7">
          <div class="section-heading">
            <p class="eyebrow">Segment intelligence</p>
            <h2>Panel readout</h2>
          </div>
          <div class="segment-stack">
            ${dashboard.segmentInsights.map(renderSegmentInsight).join('')}
          </div>
        </article>

        <article class="panel span-5 trend-board">
          <div class="section-heading">
            <p class="eyebrow">Trend analysis</p>
            <h2>Momentum signals</h2>
          </div>
          ${dashboard.rankedTrends.map(renderTrend).join('')}
        </article>
      </section>

      <section class="content-grid">
        <article class="panel span-6">
          <div class="section-heading">
            <p class="eyebrow">Recommended next moves</p>
            <h2>Research queue</h2>
          </div>
          <div class="recommendation-list">
            ${dashboard.recommendations.map(renderRecommendation).join('')}
          </div>
        </article>

        <article class="panel span-6">
          <div class="section-heading">
            <p class="eyebrow">Qualitative feed</p>
            <h2>Interview signals</h2>
          </div>
          <div class="note-list">
            ${dashboard.recentInterviewNotes
              .map(
                (note) => `
                  <div class="note">
                    <div>
                      <strong>${note.theme}</strong>
                      <span>${note.segment} · ${note.sentiment}</span>
                    </div>
                    <p>${note.excerpt}</p>
                    <meter min="0" max="100" value="${note.signalStrength}">${note.signalStrength}</meter>
                  </div>
                `
              )
              .join('')}
          </div>
        </article>
      </section>

      <section class="panel">
        <div class="section-heading">
          <p class="eyebrow">Mocked integrations</p>
          <h2>Local data connectors</h2>
        </div>
        <div class="integration-grid">
          ${dashboard.integrationDigest
            .map(
              (integration) => `
                <div class="integration ${integration.status}">
                  <div>
                    <strong>${integration.name}</strong>
                    <span>${integration.kind}</span>
                  </div>
                  <p>${integration.note}</p>
                  <dl>
                    <div><dt>Status</dt><dd>${integration.status}</dd></div>
                    <div><dt>Records</dt><dd>${integration.recordsSynced}</dd></div>
                    <div><dt>Last sync</dt><dd>${formatDate(integration.lastSync)}</dd></div>
                  </dl>
                </div>
              `
            )
            .join('')}
        </div>
      </section>
    </main>
  `;
}

function metricCard(label: string, value: string, helper: string): string {
  return `
    <article class="metric panel">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${helper}</small>
    </article>
  `;
}

function renderSegmentInsight(insight: SegmentInsight): string {
  return `
    <div class="segment-row">
      <div>
        <strong>${insight.segment}</strong>
        <span>${insight.panelSize} panelists · ${insight.responseCount} responses · ${insight.dominantSentiment}</span>
      </div>
      <div class="score-strip" aria-label="Scores for ${insight.segment}">
        ${scorePill('Sat', insight.avgSatisfaction)}
        ${scorePill('Intent', insight.avgPurchaseIntent)}
        ${scorePill('Price', insight.avgPriceSensitivity)}
        ${scorePill('Sustain', insight.avgSustainabilityPriority)}
      </div>
      <div class="tag-row">
        ${insight.topTags.map((tag) => `<span>${tag}</span>`).join('')}
      </div>
    </div>
  `;
}

function renderTrend(trend: TrendSignal): string {
  return `
    <div class="trend">
      <div class="trend-score">${trendScore(trend)}</div>
      <div>
        <strong>${trend.label}</strong>
        <span>${trend.category} · ${trend.mentions} mentions · +${trend.weekOverWeekDelta}% WoW</span>
        <div class="tag-row compact">
          ${trend.supportingTags.map((tag) => `<span>${tag}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderRecommendation(recommendation: Recommendation): string {
  return `
    <div class="recommendation ${recommendation.priority}">
      <span>${recommendation.priority} priority</span>
      <strong>${recommendation.title}</strong>
      <p>${recommendation.rationale}</p>
      <small>Segments: ${recommendation.relatedSegments.join(', ')} · Signals: ${recommendation.sourceSignals.join(', ')}</small>
    </div>
  `;
}

function renderValidationStatus(messages: string[]): string {
  if (messages.length === 0) {
    return '<section class="validation ok">Data validation passed for local synthetic fixtures.</section>';
  }

  return `<section class="validation issue">Data validation issues: ${messages.join(' ')}</section>`;
}

function scorePill(label: string, score: number): string {
  return `<span><b>${label}</b>${score.toFixed(1)}</span>`;
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'UTC',
    timeZoneName: 'short'
  }).format(new Date(value));
}
