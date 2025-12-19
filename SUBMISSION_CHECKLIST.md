# Codegeist 2025 Submission Checklist

## App Information

- **App Name**: FDE Autopilot
- **Tagline**: Automated forward-deployed engineer for customer feedback triage
- **Category (Primary)**: Apps for Software Teams
- **Category (Secondary)**: Best Rovo Apps (if Rovo agent is enabled)
- **Category (Tertiary)**: Runs on Atlassian (no external egress)

## Pre-Submission Requirements

### 1. Code & Functionality

- [x] App is fully functional
- [x] No external API dependencies (pure Atlassian APIs)
- [x] Error handling implemented
- [x] No hardcoded credentials or secrets
- [x] `.gitignore` includes `.env`, `.forge/`, `node_modules/`
- [ ] All dependencies are latest stable versions
- [x] Code is well-commented and maintainable

### 2. Forge Deployment

- [ ] App is registered: `forge register` completed
- [ ] App is deployed: `forge deploy` successful
- [ ] App is installed on test site
- [ ] Testing completed with real Confluence + Jira data
- [ ] No console errors in browser or Forge logs

### 3. Documentation

- [x] `README.md` created with:
  - [x] What it does (2-3 sentence summary)
  - [x] Why it's unique
  - [x] Installation instructions
  - [x] Demo instructions
  - [x] Troubleshooting guide
- [x] `DEMO_SCRIPT.md` created (under 5 min)
- [x] Code comments in all major functions
- [x] Example Confluence page template included

### 4. Demo Video

- [ ] Video recorded (max 5 minutes)
- [ ] Shows real app functionality (not mockup)
- [ ] Demonstrates 2-click workflow:
  1. Fill form in Confluence macro
  2. Run triage → Create Jira ticket
  3. Show generated Jira issue
  4. Show Confluence comment
- [ ] Highlights key features:
  - [ ] Automated triage
  - [ ] Implementation plan generation
  - [ ] Jira ticket creation
  - [ ] Confluence integration
  - [ ] Traceability
- [ ] Clear audio and screen recording
- [ ] Uploaded to YouTube/Vimeo with public/unlisted access
- [ ] Video link added to submission form

### 5. App Sharing & Installation

**How to Enable Sharing:**

1. Go to [Atlassian Developer Console](https://developer.atlassian.com/console/myapps/)
2. Select your app: "FDE Autopilot"
3. Navigate to **"Sharing"** tab
4. Click **"Share this app"**
5. Choose **"Anyone with the link"**
6. Copy the generated installation link
7. Add this link to your submission

**Installation Link Format:**
```
https://developer.atlassian.com/console/install/[APP_ID]?signature=[SIGNATURE]
```

- [ ] Sharing enabled in Developer Console
- [ ] Installation link generated
- [ ] Link tested in incognito/private browser
- [ ] Link added to submission form

### 6. App ID & Metadata

**Finding Your App ID:**

1. Go to Developer Console
2. Select your app
3. Look for the App ID in the URL or app details page
4. Format: `ari:cloud:ecosystem::app/[UUID]`

- [ ] App ID copied from Developer Console
- [ ] App ID added to submission form
- [ ] Verify app version is correct (check `manifest.yml`)

### 7. Testing Checklist

Test all features work end-to-end:

- [ ] **Macro Installation**: Can insert macro into Confluence page
- [ ] **Macro Configuration**: Can set Jira project key and options
- [ ] **Form Input**: All fields accept data correctly
- [ ] **Save Functionality**: Data persists after save
- [ ] **Triage Engine**:
  - [ ] Classifies Bug correctly
  - [ ] Classifies UX issue correctly
  - [ ] Classifies Feature request correctly
  - [ ] Assigns correct severity (P0-P3)
  - [ ] Identifies component
  - [ ] Generates root cause hypothesis
  - [ ] Creates implementation plan
  - [ ] Generates acceptance criteria
  - [ ] Creates test plan
- [ ] **Jira Integration**:
  - [ ] Creates issue successfully
  - [ ] Issue has complete description
  - [ ] Priority mapped correctly
  - [ ] Labels applied
  - [ ] Component set (if applicable)
  - [ ] Link back to Confluence included
- [ ] **Confluence Integration**:
  - [ ] Comment added to page
  - [ ] Comment formatted correctly
  - [ ] Includes Jira ticket link
  - [ ] Shows triage summary
- [ ] **Error Handling**:
  - [ ] Handles missing required fields
  - [ ] Shows error if Jira project doesn't exist
  - [ ] Handles API failures gracefully
  - [ ] Error messages are user-friendly

### 8. Submission Form Fields

Prepare answers for the Codegeist submission form:

**App Information:**
- **Name**: FDE Autopilot
- **Description**: Automated forward-deployed engineer that transforms Confluence customer feedback into production-ready Jira issues with smart triage, implementation plans, and full traceability.
- **Problem Statement**: Product teams waste hours manually triaging customer feedback and creating Jira issues with inconsistent quality.
- **Solution**: FDE Autopilot automates the entire workflow with 2 clicks, generating Bug/UX/Feature classification, severity, root cause hypothesis, implementation plans, acceptance criteria, and test plans.
- **Unique Value**: No external dependencies, deterministic AI heuristics, developer-ready output, complete audit trail, and 10x faster than manual triage.

**Technical Details:**
- **Primary Atlassian Product**: Confluence
- **Secondary Product**: Jira
- **Forge Modules Used**:
  - `confluence:macro` - FDE Intake form
  - `function` - Backend resolvers
  - `trigger` - Confluence page events
  - Storage API - Persistence
- **Permissions Required**:
  - `read:confluence-content.all`
  - `write:confluence-content`
  - `read:jira-work`
  - `write:jira-work`
  - `storage:app`

**Categories:**
- [x] Apps for Software Teams (primary)
- [ ] Best Rovo Apps (optional, if Rovo agent added)
- [x] Runs on Atlassian (eligible - no external egress)

**Video URL**: [Your YouTube/Vimeo link]

**Installation Link**: [Your app sharing link]

**GitHub/Source Repository** (optional): [Your repo URL]

### 9. Final Checks Before Submit

- [ ] Tested on a clean Atlassian site (not just dev environment)
- [ ] Verified all links work (installation, video, repo)
- [ ] Checked for typos in submission text
- [ ] Reviewed demo video one more time
- [ ] Confirmed app is deployed to production (not just tunnel)
- [ ] App manifest has correct version number
- [ ] No "TODO" or placeholder text remaining in code
- [ ] All console.log debugging statements removed or minimized

### 10. Post-Submission

- [ ] Keep the app deployed and accessible
- [ ] Monitor for any judge feedback or questions
- [ ] Keep installation link active
- [ ] Be ready to provide support if judges need help
- [ ] Share on social media (optional but recommended)

## Common Issues & Solutions

**Issue: "App not found" when judges try to install**
- Solution: Verify sharing is enabled and link is correct

**Issue: Video doesn't load**
- Solution: Make sure YouTube/Vimeo is set to "Public" or "Unlisted" (not Private)

**Issue: Jira ticket creation fails**
- Solution: Verify permissions include `write:jira-work` in manifest

**Issue: Confluence comment not appearing**
- Solution: Check `write:confluence-content` permission and test with real page

**Issue: App crashes on load**
- Solution: Check Forge logs: `forge logs` or Developer Console

## Resources

- [Codegeist Official Site](https://codegeist.devpost.com/)
- [Forge Documentation](https://developer.atlassian.com/platform/forge/)
- [Atlassian Developer Console](https://developer.atlassian.com/console/myapps/)
- [Community Support](https://community.developer.atlassian.com/)

## Submission Deadline

**Confirm deadline date and time (usually displayed on Devpost)**

Set reminders:
- [ ] 1 week before deadline
- [ ] 3 days before deadline
- [ ] 1 day before deadline
- [ ] 1 hour before deadline (for final checks)

---

## Quick Pre-Submit Test

Run this 5-minute test right before submitting:

1. Open incognito browser
2. Visit your installation link
3. Install to test site
4. Go to Confluence, create new page
5. Insert FDE Intake macro
6. Fill form with test data
7. Click "Save" → "Run Triage" → "Create Jira Ticket"
8. Verify Jira issue created
9. Verify Confluence comment added
10. If all pass → SUBMIT! ✅

**Good luck! 🚀**
