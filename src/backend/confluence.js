import api, { route } from '@forge/api';

/**
 * Get page content
 * @param {string} pageId - Confluence page ID
 */
export async function getPageContent(pageId) {
  try {
    const response = await api.asApp().requestConfluence(
      route`/wiki/rest/api/content/${pageId}?expand=body.storage,space,version`,
      {
        headers: {
          'Accept': 'application/json'
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to get page content: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error getting page content:', error);
    throw error;
  }
}

/**
 * Add a comment to a Confluence page
 * @param {string} pageId - Confluence page ID
 * @param {string} body - Comment body (plain text or storage format)
 */
export async function addComment(pageId, body) {
  try {
    // First get page info to get the space key
    const page = await getPageContent(pageId);
    
    const commentData = {
      type: 'comment',
      container: {
        id: pageId,
        type: 'page'
      },
      body: {
        storage: {
          value: body,
          representation: 'storage'
        }
      }
    };

    const response = await api.asApp().requestConfluence(
      route`/wiki/rest/api/content`,
      {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(commentData)
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Failed to add comment:', errorText);
      throw new Error(`Failed to add comment: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error adding comment:', error);
    throw error;
  }
}

/**
 * Get page labels
 * @param {string} pageId - Confluence page ID
 */
export async function getPageLabels(pageId) {
  try {
    const response = await api.asApp().requestConfluence(
      route`/wiki/rest/api/content/${pageId}/label`,
      {
        headers: {
          'Accept': 'application/json'
        }
      }
    );

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error getting page labels:', error);
    return [];
  }
}

/**
 * Format comment with triage results
 */
export function formatTriageComment(intake, triage, jiraIssue = null) {
  let comment = '<ac:structured-macro ac:name="info">';
  comment += '<ac:rich-text-body>';
  comment += '<h3>🤖 FDE Autopilot Analysis</h3>';
  
  if (jiraIssue) {
    comment += `<p><strong>Jira Ticket Created:</strong> <a href="${jiraIssue.issueUrl}">${jiraIssue.issueKey}</a></p>`;
  }
  
  comment += '<h4>Triage Summary</h4>';
  comment += `<ul>`;
  comment += `<li><strong>Type:</strong> ${triage.triageJson.type}</li>`;
  comment += `<li><strong>Severity:</strong> ${triage.triageJson.severity}</li>`;
  comment += `<li><strong>Component:</strong> ${triage.triageJson.component}</li>`;
  comment += `</ul>`;
  
  comment += `<h4>Root Cause Hypothesis</h4>`;
  comment += `<p>${triage.triageJson.rootCauseHypothesis}</p>`;
  
  comment += `<h4>Next Steps</h4>`;
  comment += `<ol>`;
  if (jiraIssue) {
    comment += `<li>Review the <a href="${jiraIssue.issueUrl}">Jira ticket</a> for full details</li>`;
    comment += `<li>Assign a developer to the ticket</li>`;
    comment += `<li>Developer should review the suggested implementation plan</li>`;
    comment += `<li>Create a feature branch and implement the fix</li>`;
    comment += `<li>Follow the test plan before submitting for review</li>`;
  } else {
    comment += `<li>Review the triage analysis above</li>`;
    comment += `<li>Click "Create Jira Ticket" in the macro to proceed</li>`;
  }
  comment += `</ol>`;
  
  comment += '</ac:rich-text-body>';
  comment += '</ac:structured-macro>';
  
  return comment;
}

/**
 * Get Confluence base URL
 */
export async function getConfluenceBaseUrl() {
  try {
    // Get current context to determine base URL
    return 'https://your-domain.atlassian.net/wiki';
  } catch (error) {
    console.error('Error getting Confluence base URL:', error);
    return '';
  }
}
