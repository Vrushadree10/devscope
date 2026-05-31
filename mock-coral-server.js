const http = require('http');

// Mock data that simulates Coral MCP responses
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
    },
    {
      author_name: "David Lee",
      commit_msg: "docs: update API documentation",
      committed_at: "2026-05-23T11:30:00Z",
      slack_thread: "Documentation review",
      sentry_level: "info",
      bug_title: "Missing API docs"
    },
    {
      author_name: "Eve Martinez",
      commit_msg: "perf: optimize database queries",
      committed_at: "2026-05-20T08:45:30Z",
      slack_thread: "Performance optimization discussion",
      sentry_level: "warning",
      bug_title: "Slow query performance"
    }
  ]
};

const server = http.createServer((req, res) => {
  // Handle CORS for browser requests
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Health check endpoint
  if (req.url === '/health' && req.method === 'GET') {
    console.log('[HEALTH] Health check requested');
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ 
      status: 'ok',
      service: 'Mock Coral MCP Server',
      version: '1.0.0',
      timestamp: new Date().toISOString()
    }));
    return;
  }

  // MCP endpoint - handles SQL queries
  if (req.url === '/mcp' && req.method === 'POST') {
    let body = '';
    
    req.on('data', chunk => {
      body += chunk.toString();
    });
    
    req.on('end', () => {
      try {
        const request = JSON.parse(body);
        console.log('[MCP] Received query request:');
        console.log('  Query:', request.query?.substring(0, 100) + '...');
        console.log('  Parameters:', JSON.stringify(request.parameters));
        
        // Simulate processing delay
        setTimeout(() => {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(mockData));
          console.log('[MCP] Returned', mockData.results.length, 'results');
        }, 500); // 500ms delay to simulate real server
        
      } catch (error) {
        console.error('[ERROR] Failed to parse request:', error.message);
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ 
          error: 'Invalid JSON request',
          message: error.message 
        }));
      }
    });
    
    req.on('error', (error) => {
      console.error('[ERROR] Request error:', error.message);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ 
        error: 'Internal server error',
        message: error.message 
      }));
    });
    
    return;
  }

  // 404 for unknown endpoints
  console.log('[404] Unknown endpoint:', req.method, req.url);
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ 
    error: 'Not Found',
    message: `Endpoint ${req.url} not found`,
    availableEndpoints: ['/health', '/mcp']
  }));
});

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || 'localhost';

server.listen(PORT, HOST, () => {
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║         Mock Coral MCP Server - DevScope Testing          ║');
  console.log('╚════════════════════════════════════════════════════════════╝');
  console.log('');
  console.log(`🚀 Server running at: http://${HOST}:${PORT}`);
  console.log(`💚 Health check:      http://${HOST}:${PORT}/health`);
  console.log(`🔍 MCP endpoint:      http://${HOST}:${PORT}/mcp`);
  console.log('');
  console.log('📝 This is a MOCK server for testing DevScope without');
  console.log('   setting up real GitHub, Slack, and Sentry integrations.');
  console.log('');
  console.log('⚠️  Press Ctrl+C to stop the server');
  console.log('');
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n🛑 Shutting down Mock Coral MCP Server...');
  server.close(() => {
    console.log('✅ Server stopped');
    process.exit(0);
  });
});

process.on('SIGTERM', () => {
  console.log('\n\n🛑 Shutting down Mock Coral MCP Server...');
  server.close(() => {
    console.log('✅ Server stopped');
    process.exit(0);
  });
});

// Made with Bob
