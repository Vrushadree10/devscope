# Token Setup Guide for DevScope

This guide explains how to obtain and configure API tokens for GitHub, Slack, and Sentry.

## 🔑 Getting Your Tokens

### 1. GitHub Personal Access Token

**Steps to create:**

1. Go to GitHub Settings: https://github.com/settings/tokens
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Give it a descriptive name: `DevScope Coral Integration`
4. Set expiration (recommended: 90 days or custom)
5. Select these scopes:
   - ✅ `repo` (Full control of private repositories)
   - ✅ `read:org` (Read org and team membership)
   - ✅ `read:user` (Read user profile data)
6. Click **"Generate token"**
7. **IMPORTANT:** Copy the token immediately (starts with `ghp_`)

**Example token format:** `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

### 2. Slack Bot Token

**Steps to create:**

1. Go to Slack API: https://api.slack.com/apps
2. Click **"Create New App"** → **"From scratch"**
3. Name it: `DevScope Bot`
4. Select your workspace
5. Go to **"OAuth & Permissions"** in the sidebar
6. Scroll to **"Scopes"** → **"Bot Token Scopes"**
7. Add these scopes:
   - ✅ `channels:history` (View messages in public channels)
   - ✅ `channels:read` (View basic channel info)
   - ✅ `groups:history` (View messages in private channels)
   - ✅ `groups:read` (View basic private channel info)
   - ✅ `im:history` (View messages in DMs)
   - ✅ `mpim:history` (View messages in group DMs)
8. Scroll up and click **"Install to Workspace"**
9. Authorize the app
10. Copy the **"Bot User OAuth Token"** (starts with `xoxb-`)

**Example token format:** `xoxb-xxxxxxxxxxxx-xxxxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxx`

### 3. Sentry Auth Token

**Steps to create:**

1. Go to Sentry Settings: https://sentry.io/settings/account/api/auth-tokens/
2. Click **"Create New Token"**
3. Name it: `DevScope Integration`
4. Select these scopes:
   - ✅ `project:read` (Read project data)
   - ✅ `event:read` (Read error events)
   - ✅ `org:read` (Read organization data)
5. Click **"Create Token"**
6. Copy the token immediately

**Example token format:** `sntrys_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

## 📝 Where to Place Your Tokens

### Option 1: Environment Variables (Recommended)

Create a `.env` file in the `devscope` directory:

```bash
# devscope/.env

# GitHub Token
GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Slack Token
SLACK_TOKEN=xoxb-xxxxxxxxxxxx-xxxxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxx

# Sentry Token
SENTRY_TOKEN=sntrys_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Your GitHub username/organization
GITHUB_OWNER=your-username-or-org

# Your GitHub repository name
GITHUB_REPO=your-repo-name

# Your Slack workspace ID
SLACK_WORKSPACE=your-workspace

# Your Sentry organization slug
SENTRY_ORG=your-org-slug

# Your Sentry project slug
SENTRY_PROJECT=your-project-slug
```

**IMPORTANT:** Add `.env` to your `.gitignore` to prevent committing secrets:

```bash
# Add to .gitignore
.env
*.env
```

### Option 2: Coral Configuration File

Create `devscope/coral-config.yml`:

```yaml
datasources:
  github:
    type: github
    token: ${GITHUB_TOKEN}  # References environment variable
    owner: ${GITHUB_OWNER}
    repos:
      - ${GITHUB_REPO}
  
  slack:
    type: slack
    token: ${SLACK_TOKEN}
    workspace: ${SLACK_WORKSPACE}
  
  sentry:
    type: sentry
    token: ${SENTRY_TOKEN}
    organization: ${SENTRY_ORG}
    projects:
      - ${SENTRY_PROJECT}
```

## 🚀 Using the Tokens

### Load Environment Variables

**On Windows (PowerShell):**
```powershell
# Load from .env file
Get-Content .env | ForEach-Object {
    if ($_ -match '^([^=]+)=(.*)$') {
        [Environment]::SetEnvironmentVariable($matches[1], $matches[2], 'Process')
    }
}
```

**On macOS/Linux (Bash):**
```bash
# Load from .env file
export $(cat .env | xargs)
```

### Start Coral with Configuration

```bash
# Start Coral MCP server with your config
coral serve --config coral-config.yml --port 3000
```

## 🔒 Security Best Practices

1. **Never commit tokens to Git**
   - Always use `.gitignore` for `.env` files
   - Use environment variables or secret managers

2. **Rotate tokens regularly**
   - GitHub: Every 90 days
   - Slack: When team members leave
   - Sentry: Quarterly

3. **Use minimal permissions**
   - Only grant scopes you actually need
   - Review and revoke unused tokens

4. **Store securely**
   - Use password managers for backup
   - Don't share tokens in chat/email
   - Use secret management tools in production

## 🔍 Verifying Your Setup

### Test GitHub Connection

```bash
curl -H "Authorization: token YOUR_GITHUB_TOKEN" \
  https://api.github.com/user
```

### Test Slack Connection

```bash
curl -H "Authorization: Bearer YOUR_SLACK_TOKEN" \
  https://slack.com/api/auth.test
```

### Test Sentry Connection

```bash
curl -H "Authorization: Bearer YOUR_SENTRY_TOKEN" \
  https://sentry.io/api/0/organizations/YOUR_ORG/
```

## ❓ Troubleshooting

### "Invalid token" errors

- Verify token hasn't expired
- Check token format (correct prefix: `ghp_`, `xoxb-`, `sntrys_`)
- Ensure all required scopes are granted

### "Permission denied" errors

- Review and add missing scopes
- Reinstall Slack app with new permissions
- Regenerate token with correct permissions

### "Organization not found" errors

- Verify organization/workspace names are correct
- Check you have access to the organization
- Ensure token has `org:read` scope

## 📚 Additional Resources

- [GitHub Token Documentation](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token)
- [Slack Bot Token Guide](https://api.slack.com/authentication/token-types)
- [Sentry Auth Tokens](https://docs.sentry.io/api/auth/)

## 🆘 Need Help?

If you're still having issues:
1. Check the Coral server logs for detailed errors
2. Verify tokens in the respective platform's settings
3. Test each API connection individually
4. Review the [setup-guide.md](./demo/setup-guide.md) for complete setup instructions