# 🚀 Quick Start Guide

Get DevScope running in 5 minutes!

## Step 1: Get Your Tokens (5 minutes)

### GitHub Token
1. Visit: https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Select scopes: `repo`, `read:org`, `read:user`
4. Copy token (starts with `ghp_`)

### Slack Token
1. Visit: https://api.slack.com/apps
2. Create new app → "From scratch"
3. Add bot scopes: `channels:history`, `channels:read`
4. Install to workspace
5. Copy "Bot User OAuth Token" (starts with `xoxb-`)

### Sentry Token
1. Visit: https://sentry.io/settings/account/api/auth-tokens/
2. Create new token
3. Select scopes: `project:read`, `event:read`, `org:read`
4. Copy token (starts with `sntrys_`)

**📖 Detailed instructions:** See [`TOKEN_SETUP.md`](./TOKEN_SETUP.md)

## Step 2: Configure Your Environment

1. Copy the example file:
```bash
cd devscope
cp .env.example .env
```

2. Edit `.env` with your actual values:
```bash
# Use any text editor
notepad .env        # Windows
nano .env           # macOS/Linux
code .env           # VS Code
```

3. Fill in your tokens and repository info:
```env
GITHUB_TOKEN=ghp_YOUR_ACTUAL_TOKEN_HERE
GITHUB_OWNER=your-username
GITHUB_REPO=your-repo-name

SLACK_TOKEN=xoxb-YOUR_ACTUAL_TOKEN_HERE
SLACK_WORKSPACE=your-workspace

SENTRY_TOKEN=sntrys_YOUR_ACTUAL_TOKEN_HERE
SENTRY_ORG=your-org
SENTRY_PROJECT=your-project
```

## Step 3: Install Dependencies

```bash
cd extension
npm install
```

## Step 4: Start Coral MCP Server

**Note:** You need Coral installed. If you don't have it, follow the [Coral installation guide](https://coral-docs.example.com).

```bash
# Load environment variables (Windows PowerShell)
Get-Content ../.env | ForEach-Object {
    if ($_ -match '^([^=]+)=(.*)$') {
        [Environment]::SetEnvironmentVariable($matches[1], $matches[2], 'Process')
    }
}

# Or on macOS/Linux
export $(cat ../.env | xargs)

# Start Coral server
coral serve --port 3000
```

Verify it's running:
```bash
curl http://localhost:3000/health
```

## Step 5: Run the Extension

1. Open the extension folder in VS Code:
```bash
code .
```

2. Press `F5` to launch Extension Development Host

3. In the new VS Code window, open a file from your GitHub repository

4. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)

5. Type: `DevScope: Investigate this file`

6. View results in the side panel! 🎉

## ✅ Success Checklist

- [ ] All three tokens obtained
- [ ] `.env` file created and filled
- [ ] Dependencies installed (`npm install`)
- [ ] Coral server running on port 3000
- [ ] Extension launched in VS Code
- [ ] Investigation command works

## 🆘 Troubleshooting

### "Connection refused"
- Check Coral server is running: `curl http://localhost:3000/health`
- Verify port 3000 is not in use

### "No results found"
- Ensure file exists in your GitHub repository
- Check tokens have correct permissions
- Verify repository name matches `.env` configuration

### "Invalid token"
- Double-check token format (correct prefix)
- Ensure tokens haven't expired
- Verify all required scopes are granted

## 📚 Next Steps

- Read the full [README.md](./README.md)
- Check [TOKEN_SETUP.md](./TOKEN_SETUP.md) for detailed token instructions
- Review [demo/setup-guide.md](./demo/setup-guide.md) for advanced configuration
- See [demo/example-output.md](./demo/example-output.md) for usage examples

## 💡 Tips

- Keep your `.env` file secure - never commit it!
- Rotate tokens regularly for security
- Use the VS Code Developer Console (Help → Toggle Developer Tools) to debug issues
- Check Coral server logs for detailed error messages

Happy investigating! 🔍