# Installing Coral MCP Server

This guide explains how to install and set up the Coral MCP server for DevScope.

## What is Coral?

Coral is a unified query engine that allows you to run SQL queries across multiple data sources (GitHub, Slack, Sentry, etc.) using a single interface. DevScope uses Coral to correlate data from these platforms.

## Installation Options

### Option 1: Using npm (Recommended)

If Coral is available as an npm package:

```bash
# Install globally
npm install -g coral-mcp

# Or install locally in your project
npm install coral-mcp
```

### Option 2: Using Docker

If Coral provides a Docker image:

```bash
# Pull the Coral image
docker pull coral/mcp-server:latest

# Run the container
docker run -p 3000:3000 \
  -e GITHUB_TOKEN=$GITHUB_TOKEN \
  -e SLACK_TOKEN=$SLACK_TOKEN \
  -e SENTRY_TOKEN=$SENTRY_TOKEN \
  coral/mcp-server:latest
```

### Option 3: From Source

If you need to build from source:

```bash
# Clone the Coral repository
git clone https://github.com/coral-project/coral-mcp.git
cd coral-mcp

# Install dependencies
npm install

# Build the project
npm run build

# Install globally
npm link
```

### Option 4: Using Homebrew (macOS)

If available via Homebrew:

```bash
brew install coral-mcp
```

## Alternative: Mock Server for Testing

If Coral is not yet available or you want to test DevScope without setting up all integrations, you can create a simple mock server:

### Create Mock Server

Create `devscope/mock-coral-server.js`:

```javascript
const http = require('http');

const mockData = {
  results: [
    {
      author_name: "Alice Johnson",
      commit_msg: "fix: resolve login timeout issue",
      committed_at: "2026-05-30T14:23:45Z",
      slack_thread: "Discussion about auth timeouts",
      sentry_level: "error",
      bug_title: "Login timeout after 30s"
    },
    {
      author_name: "Bob Smith",
      commit_msg: "feat: add OAuth2 support",
      committed_at: "2026-05-28T09:15:22Z",
      slack_thread: "OAuth implementation planning",
      sentry_level: "warning",
      bug_title: "OAuth redirect fails"
    },
    {
      author_name: "Carol Davis",
      commit_msg: "refactor: improve error handling",
      committed_at: "2026-05-25T16:42:11Z",
      slack_thread: "Error handling improvements",
      sentry_level: "info",
      bug_title: "Better error messages needed"
    }
  ]
};

const server = http.createServer((req, res) => {
  // Handle CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.url === '/mcp' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      console.log('Received query:', body);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(mockData));
    });
  } else if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Mock Coral MCP server running on http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`MCP endpoint: http://localhost:${PORT}/mcp`);
});
```

### Run Mock Server

```bash
cd devscope
node mock-coral-server.js
```

This will start a mock server that returns sample data, allowing you to test DevScope without setting up the full Coral infrastructure.

## Configuration After Installation

### 1. Create Configuration File

Create `devscope/coral-config.yml`:

```yaml
server:
  port: 3000
  host: localhost

datasources:
  github:
    type: github
    token: ${GITHUB_TOKEN}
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

logging:
  level: info
  format: json
```

### 2. Load Environment Variables

**Windows PowerShell:**
```powershell
Get-Content .env | ForEach-Object {
    if ($_ -match '^([^=]+)=(.*)$') {
        [Environment]::SetEnvironmentVariable($matches[1], $matches[2], 'Process')
    }
}
```

**macOS/Linux:**
```bash
export $(cat .env | xargs)
```

### 3. Start Coral Server

```bash
# If installed globally
coral serve --config coral-config.yml

# If installed locally
npx coral serve --config coral-config.yml

# With Docker
docker run -p 3000:3000 \
  -v $(pwd)/coral-config.yml:/app/config.yml \
  --env-file .env \
  coral/mcp-server:latest
```

### 4. Verify Installation

```bash
# Check health endpoint
curl http://localhost:3000/health

# Test MCP endpoint
curl -X POST http://localhost:3000/mcp \
  -H "Content-Type: application/json" \
  -d '{
    "query": "SELECT * FROM github.commits LIMIT 1",
    "parameters": {}
  }'
```

## Troubleshooting

### "coral: command not found"

**Solution:**
- Verify installation: `npm list -g coral-mcp`
- Check PATH includes npm global bin directory
- Try reinstalling: `npm install -g coral-mcp`

### "Port 3000 already in use"

**Solution:**
```bash
# Find process using port 3000
netstat -ano | findstr :3000  # Windows
lsof -i :3000                 # macOS/Linux

# Kill the process or use a different port
coral serve --config coral-config.yml --port 3001
```

Then update the URL in `devscope/extension/src/coralClient.ts`:
```typescript
const response = await fetch('http://localhost:3001/mcp', {
```

### "Connection refused"

**Solution:**
- Verify Coral is running: `curl http://localhost:3000/health`
- Check firewall settings
- Ensure correct port in configuration
- Review Coral logs for errors

### "Invalid token" or "Authentication failed"

**Solution:**
- Verify tokens in `.env` are correct
- Check token permissions/scopes
- Ensure environment variables are loaded
- Test tokens individually with API calls

## Next Steps

1. ✅ Coral installed and running
2. ✅ Configuration file created
3. ✅ Environment variables set
4. ✅ Health check passes

Now you can:
- Follow the [QUICK_START.md](./QUICK_START.md) to run DevScope
- Read [TOKEN_SETUP.md](./TOKEN_SETUP.md) for token configuration
- Check [demo/setup-guide.md](./demo/setup-guide.md) for advanced setup

## Alternative Solutions

If Coral is not available or difficult to set up:

1. **Use the Mock Server** (see above) for testing
2. **Build a Custom MCP Server** using the mock server as a template
3. **Use Direct API Calls** - Modify DevScope to call GitHub, Slack, and Sentry APIs directly
4. **Wait for Coral Release** - Check the Coral project repository for updates

## Resources

- Coral Documentation: https://coral-docs.example.com
- Coral GitHub: https://github.com/coral-project/coral-mcp
- DevScope Issues: Report installation problems on GitHub

## Need Help?

If you're having trouble installing Coral:
1. Check the Coral project documentation
2. Search for existing issues on Coral's GitHub
3. Use the mock server for testing DevScope functionality
4. Open an issue on the DevScope repository with details about your setup