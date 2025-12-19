# FDE Autopilot - Forward-Deployed Engineer Automation

**🏆 Codegeist 2025 Submission**

## What It Does

FDE Autopilot transforms raw Confluence customer feedback notes into production-ready Jira issues with automated triage, implementation plans, and patch suggestions. It acts as an "automated forward-deployed engineer" that:

1. ✅ **Triages feedback** - Automatically classifies type (Bug/UX/Feature), severity (P0-P3), and component
2. ✅ **Generates implementation plans** - Creates detailed fix suggestions, acceptance criteria, and test plans
3. ✅ **Creates Jira tickets** - Produces world-class issues with full context and traceability
4. ✅ **Writes back to Confluence** - Leaves comments with triage results and next steps

## Why It's Unique

- **No external dependencies** - Pure Atlassian APIs only (eligible for "Runs on Atlassian")
- **Deterministic AI** - Smart heuristics without external LLM calls
- **Developer-ready output** - Generates patch suggestions and implementation checklists
- **Full traceability** - Bidirectional links between Confluence feedback and Jira issues
- **2-click demo** - Insert macro → fill form → instant results

## Installation

### Prerequisites

- Atlassian Cloud site with Confluence + Jira
- Forge CLI installed: `npm install -g @forge/cli`
- Node.js 18+ or 22+ LTS

### Setup Steps

1. **Clone this repository**
   ```bash
   git clone <repo-url>
   cd fde-autopilot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Login to Forge**
   ```bash
   forge login
   ```
   Follow the prompts to authenticate with your Atlassian account.

4. **Register the app** (first time only)
   ```bash
   forge register
   ```
   Choose a unique app name when prompted.

5. **Deploy the app**
   ```bash
   forge deploy
   ```

6. **Install to your site**
   ```bash
   forge install
   ```
   Select your Confluence site and Jira site when prompted.

## How to Demo (< 2 minutes)

### Setup: Create a Test Page

1. Go to any Confluence space
2. Create a new page called "Customer Feedback - Demo"
3. Type `/fde` and insert the **FDE Intake** macro
4. Configure the macro:
   - **Jira Project Key**: Your Jira project key (e.g., "FDE" or "DEMO")
   - Leave other settings as default

### Demo Flow: The 2-Click Experience

**Click 1: Fill the intake form**

Fill in the form with this example feedback:

- **Customer**: Acme Corp
- **Product Area**: Authentication
- **Issue Summary**: Users getting 500 error on login after password reset
- **What Happened?**: After resetting password, users click the reset link and get a 500 Internal Server Error. Cannot access their accounts.
- **Expected Behavior**: Should redirect to login page with new password working
- **Steps to Reproduce**:
  ```
  1. Click "Forgot Password"
  2. Receive reset email
  3. Click reset link
  4. Enter new password
  5. Submit form
  6. See 500 error
  ```
- **Impact**: Major
- **Tags**: login, password-reset, urgent

Click **"Save Intake"**

**Click 2: Run the automation**

1. Click **"Run Triage"**
   - Watch it classify as Bug, P1 severity, Authentication component
   - See the root cause hypothesis and suggested fix
   - Review acceptance criteria and test plan

2. Click **"Create Jira Ticket"**
   - Jira issue is created with full context
   - Confluence comment is added with summary
   - Issue key appears in the macro

**Result**: You now have:
- ✅ A production-ready Jira issue
- ✅ Complete implementation plan
- ✅ Test strategy
- ✅ Traceability back to Confluence

## Sample Confluence Page Template

Copy this into a Confluence page for quick testing:

```
# Customer Feedback Intake

Use this page to capture customer feedback. The FDE Autopilot macro will automatically triage and create Jira tickets.

---

## Feedback #1: [Insert FDE Intake macro here]

Customer: Acme Corp
Issue: Login 500 error after password reset
Urgency: High

[Use the macro above to process this feedback]

---

## Notes

- All created tickets are tagged with `fde-autopilot` and `customer-feedback`
- Check the Confluence comments for triage summaries
- Developers: Review the implementation plan in the Jira ticket description
```

## Development

### Local Development with Tunnel

```bash
forge tunnel
```

This allows real-time testing without deploying. Make code changes and refresh the Confluence page to see updates.

### Project Structure

```
fde-autopilot/
├── manifest.yml          # App configuration and modules
├── src/
│   ├── index.js          # Main app (UI + backend)
│   └── backend/
│       ├── storage.js    # Key-value storage helpers
│       ├── triage.js     # Triage logic and heuristics
│       ├── jira.js       # Jira API integration
│       └── confluence.js # Confluence API integration
├── package.json
└── README.md
```

### Key Features

**Triage Algorithm**:
- Type detection: Bug/UX/Feature based on keyword analysis
- Severity: P0 (outage) → P1 (major) → P2 (minor) → P3 (cosmetic)
- Component mapping: Auth, Billing, Search, Settings, UI, etc.
- Root cause hypothesis generation
- Implementation plan suggestions

**Jira Integration**:
- Creates issues with rich descriptions
- Maps severity to Jira priority
- Adds labels for filtering
- Links back to Confluence source

**Confluence Integration**:
- Adds structured comments with results
- Uses Confluence storage format macros
- Maintains bidirectional traceability

## Safety & Best Practices

✅ **Never auto-merges code** - Only generates patch suggestions as text
✅ **Requires human review** - Developer must review and implement
✅ **No external egress** - All processing happens within Atlassian
✅ **Audit trail** - Full history in Confluence comments + Jira links

## Categories

This app qualifies for:
- **🎯 Apps for Software Teams** (primary)
- **🤖 Best Rovo Apps** (if Rovo agent is enabled)
- **🏢 Runs on Atlassian** (no external APIs)

## Troubleshooting

**"Failed to create Jira issue"**
- Verify the Jira project key exists and you have permission to create issues
- Check that the issue type (Bug/Task) exists in your project

**"No intake data found"**
- Make sure to click "Save Intake" before running triage

**Macro not appearing**
- Redeploy: `forge deploy`
- Reinstall: `forge install --upgrade`

## Support & Feedback

Built with ❤️ for Codegeist 2025

For issues or questions, see the demo video or contact the development team.

## License

MIT License - see LICENSE file for details
