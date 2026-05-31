# DevScope Setup Guide

This guide walks you through setting up DevScope for the first time.

## Prerequisites

Before using DevScope, you need:

1. **VS Code** version 1.85.0 or higher
2. **Coral MCP Server** running locally
3. **Data Sources** configured in Coral:
   - GitHub repository access
   - Slack workspace integration
   - Sentry project connection

## Step 1: Install the Extension

### From Source (Development)

```bash
# Clone the repository
git clone <repository-url>
cd devscope/extension

# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Open in VS Code
code .

# Press F5 to launch Extension Development Host
```

### From VSIX Package

```bash
# Install the packaged extension
code --install-extension devscope-0.0.1.vsix
```

## Step 2: Set Up Coral MCP Server

DevScope requires a Coral MCP server to query across data sources.

### Install Coral

```bash
# Follow Coral installation instructions
# https://coral-docs.example.com/installation
```

### Configure Data Sources

Create a Coral configuration file with your data sources:

```yaml
# coral-config.yml
datasources:
  github:
    type: github
    token: ${GITHUB_TOKEN}
    repos:
      - owner/repo-name
  
  slack:
    type: slack
    token: ${SLACK_TOKEN}
    workspace: your-workspace
  
  sentry:
    type: sentry
    token: ${SENTRY_TOKEN}
    organization: your-org
    projects:
      - project-name
```

### Start the Server

```bash
# Start Coral MCP server on port 3000
coral serve --config coral-config.yml --port 3000
```

Verify it's running:
```bash
curl http://localhost:3000/health
```

## Step 3: Configure DevScope

The extension expects the MCP server at `http://localhost:3000/mcp`.

If your server runs on a different port, update the URL in:
- `devscope/extension/src/coralClient.ts` (line 28)
- `devscope/.bob/mcp.json` (for Bob integration)

## Step 4: Test the Extension

1. Open a file in VS Code from your configured GitHub repository
2. Open Command Palette (Ctrl+Shift+P / Cmd+Shift+P)
3. Run: `DevScope: Investigate this file`
4. View results in the side panel

### Expected Behavior

- **Loading spinner** appears while querying
- **Results table** shows correlated data from GitHub, Slack, and Sentry
- **Error message** if server is unreachable or no data found

## Step 5: Verify Data Flow

### Check GitHub Data
```sql
-- Test query in Coral
SELECT * FROM github.commits 
WHERE file_path = 'src/example.ts' 
LIMIT 5;
```

### Check Slack Data
```sql
-- Verify Slack messages are indexed
SELECT * FROM slack.messages 
WHERE text LIKE '%commit%' 
LIMIT 5;
```

### Check Sentry Data
```sql
-- Verify Sentry issues are available
SELECT * FROM sentry.issues 
WHERE title LIKE '%error%' 
LIMIT 5;
```

## Troubleshooting

### Extension Not Activating

**Problem:** Command not found in Command Palette

**Solution:**
- Reload VS Code window (Ctrl+R / Cmd+R)
- Check extension is enabled in Extensions panel
- Verify `activationEvents` in package.json

### Connection Refused

**Problem:** "Failed to investigate file: Connection refused"

**Solution:**
- Verify Coral server is running: `curl http://localhost:3000/health`
- Check firewall settings
- Ensure correct port in configuration

### No Results Found

**Problem:** Query succeeds but returns empty results

**Solution:**
- Verify file exists in GitHub repository
- Check data sources are properly configured in Coral
- Test individual data sources with direct SQL queries
- Ensure file path format matches GitHub records

### Timeout Errors

**Problem:** "Request timeout: The investigation took too long"

**Solution:**
- Check Coral server performance
- Verify data source connections are healthy
- Consider optimizing the SQL query
- Increase timeout in `coralClient.ts` if needed

## Advanced Configuration

### Custom SQL Queries

Modify `coral/queries/investigate_file.sql` to customize the investigation:

```sql
-- Example: Add more data sources
SELECT
  c.author_name,
  c.message AS commit_msg,
  c.committed_at,
  s.title AS slack_thread,
  e.level AS sentry_level,
  e.title AS bug_title,
  j.key AS jira_ticket  -- Add JIRA
FROM github.commits c
JOIN slack.messages s ON s.text LIKE '%' || c.sha || '%'
JOIN sentry.issues e ON e.title LIKE '%' || c.file_path || '%'
LEFT JOIN jira.issues j ON j.description LIKE '%' || c.sha || '%'
WHERE c.file_path = :filePath
ORDER BY c.committed_at DESC
LIMIT 10;
```

### Environment Variables

Set environment variables for sensitive data:

```bash
export GITHUB_TOKEN=ghp_xxxxxxxxxxxxx
export SLACK_TOKEN=xoxb-xxxxxxxxxxxxx
export SENTRY_TOKEN=xxxxxxxxxxxxx
```

### Multiple Repositories

Configure Coral to query multiple repositories:

```yaml
datasources:
  github:
    repos:
      - org/frontend
      - org/backend
      - org/mobile
```

## Next Steps

- Read the [Example Output](./example-output.md) to understand results
- Explore the [README](../README.md) for feature details
- Check the [CHANGELOG](../CHANGELOG.md) for version history
- Report issues on GitHub

## Support

For help:
- Check VS Code Developer Console (Help > Toggle Developer Tools)
- Review Coral server logs
- Open an issue on GitHub