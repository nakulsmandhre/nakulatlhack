/**
 * Triage intake using deterministic heuristics
 * @param {object} intake - The intake record
 * @param {object} config - Macro configuration
 * @returns {object} Triage results
 */
export function triageIntake(intake, config = {}) {
  const {
    summary = '',
    whatHappened = '',
    expected = '',
    reproSteps = '',
    impact = '',
    tags = '',
    productArea = ''
  } = intake;

  // Combine text for analysis
  const allText = `${summary} ${whatHappened} ${expected} ${reproSteps} ${tags}`.toLowerCase();

  // Determine type
  const type = determineType(allText);
  
  // Determine severity
  const severity = determineSeverity(allText, impact);
  
  // Determine component
  const component = determineComponent(allText, productArea, config);
  
  // Generate root cause hypothesis
  const rootCauseHypothesis = generateRootCauseHypothesis(type, allText);
  
  // Generate suggested fix
  const suggestedFix = generateSuggestedFix(type, allText, summary);
  
  // Generate acceptance criteria
  const acceptanceCriteria = generateAcceptanceCriteria(type, expected, whatHappened);
  
  // Generate test plan
  const testPlan = generateTestPlan(type, reproSteps);
  
  // Generate patch suggestion (as text)
  const patchSuggestionText = generatePatchSuggestion(type, component, suggestedFix);
  
  // Human-readable summary
  const humanSummary = generateHumanSummary({
    type,
    severity,
    component,
    rootCauseHypothesis,
    suggestedFix
  });

  return {
    triageJson: {
      type,
      severity,
      component,
      rootCauseHypothesis,
      suggestedFix,
      priority: mapSeverityToPriority(severity)
    },
    humanSummary,
    acceptanceCriteria,
    testPlan,
    patchSuggestionText
  };
}

function determineType(text) {
  const bugKeywords = ['crash', 'error', 'exception', 'bug', 'broken', 'fail', 'stack trace', 'cannot', 'doesn\'t work', '500', '404', 'null pointer'];
  const uxKeywords = ['confusing', 'can\'t find', 'ui', 'button', 'layout', 'unclear', 'hard to', 'difficult', 'usability', 'design', 'visual'];
  const featureKeywords = ['feature request', 'wish', 'need ability', 'support for', 'would like', 'enhancement', 'new feature', 'add'];

  let bugScore = 0;
  let uxScore = 0;
  let featureScore = 0;

  bugKeywords.forEach(keyword => {
    if (text.includes(keyword)) bugScore++;
  });
  
  uxKeywords.forEach(keyword => {
    if (text.includes(keyword)) uxScore++;
  });
  
  featureKeywords.forEach(keyword => {
    if (text.includes(keyword)) featureScore++;
  });

  if (bugScore >= uxScore && bugScore >= featureScore) return 'Bug';
  if (uxScore >= featureScore) return 'UX';
  return 'Feature';
}

function determineSeverity(text, impact) {
  const impactLower = impact.toLowerCase();
  
  // Check for P0 indicators
  const p0Keywords = ['data loss', 'security', 'outage', 'prod down', 'production', 'cannot use', 'complete failure', 'critical'];
  if (p0Keywords.some(k => text.includes(k) || impactLower.includes(k)) || impactLower === 'outage') {
    return 'P0';
  }
  
  // Check for P1 indicators
  const p1Keywords = ['major', 'blocked', 'many users', 'high impact', 'urgent'];
  if (p1Keywords.some(k => text.includes(k) || impactLower.includes(k)) || impactLower === 'major') {
    return 'P1';
  }
  
  // Check for P3 indicators
  const p3Keywords = ['cosmetic', 'minor', 'polish', 'nice to have', 'low priority'];
  if (p3Keywords.some(k => text.includes(k) || impactLower.includes(k)) || impactLower === 'cosmetic') {
    return 'P3';
  }
  
  // Default to P2
  return 'P2';
}

function determineComponent(text, productArea, config) {
  const componentKeywords = {
    'Authentication': ['auth', 'login', 'password', 'sso', 'sign in', 'oauth'],
    'Billing': ['billing', 'payment', 'invoice', 'subscription', 'charge'],
    'Search': ['search', 'find', 'query', 'index', 'results'],
    'Settings': ['settings', 'config', 'preference', 'configuration'],
    'Integrations': ['integration', 'api', 'webhook', 'third party', 'connector'],
    'UI': ['button', 'menu', 'layout', 'display', 'render', 'css', 'style'],
    'Performance': ['slow', 'performance', 'lag', 'timeout', 'speed'],
    'Data': ['data', 'database', 'storage', 'export', 'import']
  };

  // Check product area first
  if (productArea) {
    for (const [component, keywords] of Object.entries(componentKeywords)) {
      if (productArea.toLowerCase().includes(component.toLowerCase())) {
        return component;
      }
    }
  }

  // Check text for keywords
  for (const [component, keywords] of Object.entries(componentKeywords)) {
    if (keywords.some(keyword => text.includes(keyword))) {
      return component;
    }
  }

  return 'General';
}

function generateRootCauseHypothesis(type, text) {
  if (type === 'Bug') {
    if (text.includes('null') || text.includes('undefined')) {
      return 'Likely a null/undefined reference issue in the code path';
    }
    if (text.includes('timeout') || text.includes('slow')) {
      return 'Possible performance bottleneck or resource contention';
    }
    if (text.includes('permission') || text.includes('access')) {
      return 'Authorization or permission check may be incorrect';
    }
    return 'Code logic error or edge case not handled properly';
  }
  
  if (type === 'UX') {
    return 'User flow or UI element placement needs improvement';
  }
  
  return 'Feature gap in current implementation';
}

function generateSuggestedFix(type, text, summary) {
  if (type === 'Bug') {
    return `1. Add null/undefined checks in affected code path\n2. Add comprehensive error handling\n3. Add logging for debugging\n4. Write unit test to prevent regression`;
  }
  
  if (type === 'UX') {
    return `1. Redesign user flow based on feedback\n2. Add clear labels and tooltips\n3. Improve visual hierarchy\n4. Conduct usability testing`;
  }
  
  return `1. Design feature spec with requirements\n2. Break down into implementation tasks\n3. Create API/interface design\n4. Implement with feature flag`;
}

function generateAcceptanceCriteria(type, expected, whatHappened) {
  const criteria = [];
  
  if (expected) {
    criteria.push(`✓ Expected behavior is achieved: ${expected.substring(0, 100)}`);
  }
  
  if (whatHappened) {
    criteria.push(`✓ Issue no longer occurs: ${whatHappened.substring(0, 100)}`);
  }
  
  criteria.push('✓ No regressions in related functionality');
  criteria.push('✓ Error handling is comprehensive');
  criteria.push('✓ Code is well-documented');
  
  if (type === 'UX') {
    criteria.push('✓ UI changes are responsive and accessible');
    criteria.push('✓ Design review approved');
  }
  
  return criteria;
}

function generateTestPlan(type, reproSteps) {
  const plan = [];
  
  if (reproSteps) {
    plan.push('**Regression Test:**');
    plan.push('Follow original reproduction steps to verify fix');
    plan.push('');
  }
  
  plan.push('**Unit Tests:**');
  plan.push('- Add test coverage for affected code paths');
  plan.push('- Test edge cases and error conditions');
  plan.push('');
  
  plan.push('**Integration Tests:**');
  plan.push('- Test end-to-end workflow');
  plan.push('- Verify no side effects on related features');
  plan.push('');
  
  if (type === 'UX') {
    plan.push('**Manual Testing:**');
    plan.push('- Test on different screen sizes');
    plan.push('- Verify keyboard navigation');
    plan.push('- Check accessibility (WCAG compliance)');
  }
  
  return plan;
}

function generatePatchSuggestion(type, component, suggestedFix) {
  return `--- Suggested Implementation Plan ---

Component: ${component}
Type: ${type}

Steps:
${suggestedFix}

Note: This is a high-level plan. Actual implementation requires:
- Detailed code review of affected files
- Architecture discussion if significant changes needed
- Testing strategy definition
- Deployment plan with rollback strategy

Recommended files to review:
- src/components/${component.toLowerCase()}/
- src/services/${component.toLowerCase()}/
- tests/${component.toLowerCase()}/

Developer should:
1. Create feature branch from main
2. Implement changes with tests
3. Run full test suite
4. Request peer review
5. Deploy to staging for validation
`;
}

function generateHumanSummary(triage) {
  return `**Triage Complete**

🏷️ **Type:** ${triage.type}
⚠️ **Severity:** ${triage.severity}
📦 **Component:** ${triage.component}

**Root Cause Hypothesis:**
${triage.rootCauseHypothesis}

**Suggested Fix:**
${triage.suggestedFix}
`;
}

function mapSeverityToPriority(severity) {
  const mapping = {
    'P0': 'Highest',
    'P1': 'High',
    'P2': 'Medium',
    'P3': 'Low'
  };
  return mapping[severity] || 'Medium';
}
