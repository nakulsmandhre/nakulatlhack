import api, { route } from '@forge/api';

/**
 * Create a Jira issue
 * @param {object} params - Issue parameters
 * @returns {object} Created issue details
 */
export async function createIssue({
  projectKey,
  issueType = 'Task',
  summary,
  description,
  labels = [],
  priority = 'Medium',
  assignee = null,
  components = []
}) {
  const issueData = {
    fields: {
      project: {
        key: projectKey
      },
      summary,
      description: {
        type: 'doc',
        version: 1,
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: description
              }
            ]
          }
        ]
      },
      issuetype: {
        name: issueType
      }
    }
  };

  // Add optional fields
  if (labels && labels.length > 0) {
    issueData.fields.labels = labels;
  }

  if (priority) {
    issueData.fields.priority = {
      name: priority
    };
  }

  if (assignee) {
    issueData.fields.assignee = {
      id: assignee
    };
  }

  if (components && components.length > 0) {
    issueData.fields.components = components.map(c => ({ name: c }));
  }

  try {
    const response = await api.asApp().requestJira(route`/rest/api/3/issue`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(issueData)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Failed to create Jira issue:', errorText);
      throw new Error(`Failed to create Jira issue: ${response.status} ${errorText}`);
    }

    const result = await response.json();
    
    return {
      issueKey: result.key,
      issueId: result.id,
      issueUrl: `${await getJiraBaseUrl()}/browse/${result.key}`
    };
  } catch (error) {
    console.error('Error creating Jira issue:', error);
    throw error;
  }
}

/**
 * Get Jira base URL
 */
async function getJiraBaseUrl() {
  try {
    const response = await api.asApp().requestJira(route`/rest/api/3/serverInfo`);
    const serverInfo = await response.json();
    return serverInfo.baseUrl;
  } catch (error) {
    console.error('Error getting Jira base URL:', error);
    return 'https://your-domain.atlassian.net';
  }
}

/**
 * Format issue description from intake and triage
 */
export function formatIssueDescription(intake, triage) {
  const {
    customer = '',
    productArea = '',
    whatHappened = '',
    expected = '',
    reproSteps = '',
    impact = '',
    tags = ''
  } = intake;

  const {
    triageJson,
    humanSummary,
    acceptanceCriteria,
    testPlan,
    patchSuggestionText
  } = triage;

  let description = '';

  // Customer context
  if (customer) {
    description += `**Customer:** ${customer}\n\n`;
  }

  if (productArea) {
    description += `**Product Area:** ${productArea}\n\n`;
  }

  // Problem statement
  description += `## Problem Statement\n\n`;
  if (whatHappened) {
    description += `**What Happened:**\n${whatHappened}\n\n`;
  }

  if (expected) {
    description += `**Expected Behavior:**\n${expected}\n\n`;
  }

  // Reproduction steps
  if (reproSteps) {
    description += `## Steps to Reproduce\n\n${reproSteps}\n\n`;
  }

  // Impact
  if (impact) {
    description += `**Impact:** ${impact}\n\n`;
  }

  // Triage results
  description += `## Triage Analysis\n\n`;
  description += `- **Type:** ${triageJson.type}\n`;
  description += `- **Severity:** ${triageJson.severity}\n`;
  description += `- **Component:** ${triageJson.component}\n`;
  description += `- **Root Cause Hypothesis:** ${triageJson.rootCauseHypothesis}\n\n`;

  // Suggested fix
  description += `## Suggested Implementation\n\n${triageJson.suggestedFix}\n\n`;

  // Acceptance criteria
  if (acceptanceCriteria && acceptanceCriteria.length > 0) {
    description += `## Acceptance Criteria\n\n`;
    acceptanceCriteria.forEach(criterion => {
      description += `${criterion}\n`;
    });
    description += `\n`;
  }

  // Test plan
  if (testPlan && testPlan.length > 0) {
    description += `## Test Plan\n\n`;
    testPlan.forEach(step => {
      description += `${step}\n`;
    });
    description += `\n`;
  }

  // Patch suggestion
  if (patchSuggestionText) {
    description += `## Implementation Plan\n\n\`\`\`\n${patchSuggestionText}\n\`\`\`\n\n`;
  }

  // Tags
  if (tags) {
    description += `**Tags:** ${tags}\n\n`;
  }

  // Traceability
  if (intake.confluencePageUrl) {
    description += `---\n**Source:** [Confluence Feedback Page](${intake.confluencePageUrl})\n`;
  }

  return description;
}
