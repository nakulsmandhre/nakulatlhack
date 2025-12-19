# FDE Autopilot - Demo Script

**Target Time: Under 5 minutes**

## Pre-Demo Setup (Done Before Recording)

1. ✅ Confluence page created: "Customer Feedback Q1 2025"
2. ✅ FDE Intake macro inserted and configured
3. ✅ Jira project "FDE" exists with Bug and Task issue types
4. ✅ Browser open to the Confluence page

## Demo Script

### Introduction (30 seconds)

> "Hi! I'm demonstrating **FDE Autopilot**, an app that turns messy customer feedback into production-ready Jira issues with automated triage and implementation plans."
>
> "The problem: Product teams get raw feedback from customers, but converting it into actionable dev work is time-consuming and inconsistent."
>
> "FDE Autopilot solves this by acting as an automated forward-deployed engineer."

### Scene 1: The Feedback (1 minute)

**Show the Confluence page with the macro**

> "Here's a typical scenario: A customer reports an issue. We capture it in Confluence using the FDE Intake macro."

**Fill the form (pre-fill to save time or do it live):**

- Customer: **Acme Corporation**
- Product Area: **Authentication**
- Summary: **Users getting 500 error on login after password reset**
- What Happened: **After resetting password, users click the reset link and get a 500 Internal Server Error. Cannot access their accounts.**
- Expected: **Should redirect to login page with new password working**
- Steps to Reproduce:
  ```
  1. Click "Forgot Password"
  2. Receive reset email
  3. Click reset link
  4. Enter new password
  5. Submit - see 500 error
  ```
- Impact: **Major - Significant workflow blocked**
- Tags: **login, password-reset, P1**

> "Now I'll save this intake."

**Click "Save Intake"**

### Scene 2: Automated Triage (1 minute)

> "Now comes the magic. I'll click 'Run Triage' and watch the AI engine work."

**Click "Run Triage"**

**Show the results that appear:**

> "Look at what it did automatically:
> - ✅ Classified as a **Bug** (not UX or Feature)
> - ✅ Assigned **P1 severity** (major impact)
> - ✅ Identified **Authentication** component
> - ✅ Generated a **root cause hypothesis**: 'Possible issue with password reset token validation or session creation'
> - ✅ Created a **suggested implementation plan** with specific steps
> - ✅ Generated **acceptance criteria** and a **test plan**"

### Scene 3: Create Jira Ticket (1.5 minutes)

> "Now I'll turn this into a Jira ticket."

**Click "Create Jira Ticket"**

**Wait for success message, then show:**

> "Boom! Ticket created. Let me show you what it generated."

**Open the Jira ticket link (click the link in the macro)**

**Show the Jira issue:**

> "This is a production-ready Jira issue. Look at the description:
> - ✅ Customer context
> - ✅ Problem statement with repro steps
> - ✅ Impact assessment
> - ✅ Complete triage analysis
> - ✅ Suggested implementation plan
> - ✅ Acceptance criteria checklist
> - ✅ Test plan with specific scenarios
> - ✅ Link back to the Confluence page for full traceability"

**Show the labels and priority:**

> "It automatically set:
> - Priority: High (mapped from P1)
> - Labels: fde-autopilot, customer-feedback, login, password-reset
> - Component: Authentication"

### Scene 4: Confluence Integration (30 seconds)

**Go back to the Confluence page**

> "Back in Confluence, notice it added a comment with the triage summary."

**Scroll to show the comment**

> "This creates a complete audit trail. Anyone can see:
> - What the issue was
> - How it was triaged
> - Where the Jira ticket is
> - What the next steps are"

### Scene 5: The Value Proposition (30 seconds)

**Show the macro one more time with status**

> "What used to take 30-60 minutes of manual work now takes 2 clicks:
> 1. Fill the form
> 2. Run triage + create ticket
>
> The result? Developers get clear, actionable issues with everything they need to implement a fix.
>
> And here's the best part: **It never auto-merges code.** It generates implementation suggestions as text that developers review, so it's safe for production use."

### Conclusion (30 seconds)

> "FDE Autopilot brings the value of a forward-deployed engineer to every customer feedback note.
>
> Key benefits:
> - ⚡ **10x faster** than manual triage
> - 📊 **Consistent quality** - no more incomplete tickets
> - 🔗 **Full traceability** - Confluence ↔ Jira bidirectional links
> - 🛡️ **Safe** - requires human review before implementation
> - 🏢 **Runs on Atlassian** - no external dependencies
>
> Thank you!"

## Pro Tips for Recording

1. **Pre-fill the form** to save time (or have it ready to paste)
2. **Use a real Jira project** with visible issues for authenticity
3. **Keep browser window clean** - close unnecessary tabs
4. **Practice the transitions** - know when to switch between Confluence and Jira
5. **Emphasize the automation** - show that it's working in real-time, not pre-recorded results
6. **Show the generated content** - scroll through the Jira description to show the quality

## Alternative: Extended Demo (7-10 minutes)

If you have more time, you can:

1. **Show multiple scenarios**:
   - Bug example (done above)
   - UX issue (e.g., confusing navigation)
   - Feature request (e.g., new integration)

2. **Demonstrate configuration**:
   - Edit the macro configuration
   - Show how to change Jira project key
   - Explain auto-run options

3. **Show the developer workflow**:
   - Assign the Jira ticket to yourself
   - Start implementing based on the plan
   - Reference the Confluence page

4. **Discuss the architecture**:
   - No external APIs - pure Atlassian
   - Deterministic heuristics
   - Extensible for Rovo integration

## Backup Plan: Pre-recorded Fallback

If live demo fails:

1. Have a backup video recording
2. Or show screenshots of each step
3. Or use a test environment with pre-created results

## Questions & Answers

**Q: Does it use AI?**
A: It uses intelligent deterministic heuristics - smart pattern matching without external LLM calls. This makes it fast, predictable, and eligible for "Runs on Atlassian."

**Q: What if the triage is wrong?**
A: Developers review everything before implementing. The app accelerates the process but doesn't replace human judgment.

**Q: Can it be customized?**
A: Yes! Macro configuration allows custom Jira projects, issue types, and component mappings. The code is also open for extension.

**Q: Does it work with Rovo?**
A: The architecture supports Rovo agents as a bonus feature. The core functionality works without Rovo.

---

**Good luck with your demo! 🚀**
