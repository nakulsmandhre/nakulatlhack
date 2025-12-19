# Quick Start Guide

## Prerequisites Checklist

Before you begin, ensure you have:

- ✅ **Atlassian Cloud site** with:
  - Confluence (Cloud)
  - Jira (Cloud)
  - Admin access to install apps
- ✅ **Development environment**:
  - Node.js 18+ or 22+ installed
  - npm or yarn
  - Forge CLI installed: `npm install -g @forge/cli`
- ✅ **Jira project** ready:
  - Project key (e.g., "FDE", "DEMO")
  - "Bug" and "Task" issue types exist

## Step 1: Authentication

You need to authenticate with Atlassian Forge:

```bash
forge login
```

**What happens:**
- Opens browser for authentication
- Generates API token
- Stores credentials locally

**If this fails:**
- Check you have a valid Atlassian account
- Verify you're admin on your Cloud site
- Try clearing browser cookies and retry

## Step 2: Register the App

Register your app with Atlassian:

```bash
cd /workspace
forge register
```

**When prompted:**
- Choose an app name: `fde-autopilot` (or any unique name)
- Confirm the app name

**What this does:**
- Creates a new app in your Atlassian Developer Console
- Generates an App ID
- Updates `manifest.yml` with the App ID

## Step 3: Deploy the App

Deploy your app to the Forge runtime:

```bash
forge deploy
```

**What this does:**
- Bundles your code
- Uploads to Atlassian servers
- Makes it ready for installation

**Expected output:**
```
✔ Bundled
✔ Uploaded
✔ Deployed
```

**If you get errors:**
- Check syntax errors in code files
- Verify manifest.yml is valid
- Run `forge deploy --verbose` for details

## Step 4: Install to Your Site

Install the deployed app to your Confluence/Jira site:

```bash
forge install
```

**When prompted:**
- Select your Confluence product
- Select your Jira product
- Confirm installation

**Expected output:**
```
✔ Installed fde-autopilot to <your-site>.atlassian.net
```

## Step 5: Test in Confluence

1. **Go to Confluence:**
   - Navigate to any space
   - Create a new page

2. **Insert the macro:**
   - Type `/fde` in the editor
   - Select "FDE Intake" from the macro list
   - Click "Insert"

3. **Configure the macro:**
   - In the macro settings:
     - **Jira Project Key**: Enter your project key (e.g., "FDE")
     - Leave other settings as default
   - Click "Save"

4. **Test the workflow:**
   - Fill in the form fields
   - Click "Save Intake"
   - Click "Run Triage" → See triage results
   - Click "Create Jira Ticket" → Verify ticket is created

5. **Verify results:**
   - Check the Jira ticket link appears
   - Open the Jira ticket and review the description
   - Check Confluence page comments for triage summary

## Step 6: Development Mode (Optional)

For real-time development and testing:

```bash
forge tunnel
```

**What this does:**
- Runs your code locally
- Hot-reloads on file changes
- Shows console logs in terminal

**Usage:**
1. Start tunnel: `forge tunnel`
2. Make code changes
3. Refresh Confluence page to see updates
4. View logs in terminal
5. Press Ctrl+C to stop

**Note:** You must keep this terminal running while developing.

## Troubleshooting

### Issue: "Macro not appearing in Confluence"

**Solution:**
```bash
forge deploy
forge install --upgrade
```

Refresh your Confluence page.

### Issue: "Failed to create Jira issue"

**Possible causes:**
1. Jira project key doesn't exist
   - Go to Jira → Projects → Verify project key
   - Update macro configuration with correct key

2. Missing issue type
   - Go to Jira → Project settings → Issue types
   - Ensure "Bug" and "Task" exist

3. Permission issues
   - Check manifest.yml has `write:jira-work` scope
   - Redeploy if needed

### Issue: "Error saving intake"

**Solution:**
- Check Forge logs: `forge logs`
- Look for errors in the output
- Common issues:
  - Storage permission missing (`storage:app` in manifest)
  - Code syntax errors
  - API timeout

### Issue: "Trigger not working"

**Solution:**
- Triggers are currently passive (won't auto-create tickets)
- This is by design for safety
- Future enhancement: enable via config

## Next Steps

1. **Customize the app:**
   - Edit `src/backend/triage.js` to adjust triage rules
   - Modify `src/index.js` to change UI
   - Update `manifest.yml` to add more config options

2. **Share with your team:**
   - Go to [Developer Console](https://developer.atlassian.com/console/myapps/)
   - Select your app
   - Go to "Sharing" tab
   - Enable "Anyone with the link"
   - Share the installation link

3. **Prepare for Codegeist:**
   - Follow `SUBMISSION_CHECKLIST.md`
   - Record demo video
   - Submit to Codegeist

## Commands Reference

| Command | Purpose |
|---------|---------|
| `forge login` | Authenticate with Atlassian |
| `forge register` | Create new app |
| `forge deploy` | Deploy code to Forge |
| `forge install` | Install to site |
| `forge install --upgrade` | Upgrade existing installation |
| `forge tunnel` | Development mode |
| `forge logs` | View app logs |
| `forge lint` | Check code for issues |
| `forge settings` | Manage CLI settings |

## Getting Help

- **Forge docs**: https://developer.atlassian.com/platform/forge/
- **Community**: https://community.developer.atlassian.com/
- **This project**: See README.md and DEMO_SCRIPT.md

---

**Ready to ship? 🚀**

Follow `SUBMISSION_CHECKLIST.md` to prepare your Codegeist submission!
