# DevScope

A VS Code extension that investigates files across GitHub, Slack, and Sentry using Coral SQL JOINs.

## 🚀 Quick Test (No Setup Required!)

Want to try DevScope immediately? Use the mock server:

```bash
# 1. Start the mock server
cd devscope
node mock-coral-server.js

# 2. In another terminal, open the extension
cd extension
code .

# 3. Press F5 to launch Extension Development Host
# 4. Open any file and run: DevScope: Investigate this file
```

That's it! You'll see sample investigation results without any configuration.

## 📋 Features

- 🔍 **Cross-platform Investigation** - Query GitHub, Slack, and Sentry in a single view
- 🚀 **One-Click Analysis** - Right-click any file to investigate
- 📊 **Visual Results** - Clean table view of correlated data
- ⚡ **Powered by Coral** - Uses Coral SQL for efficient cross-platform queries

## 📁 Project Structure

```
devscope/
├── README.md                    # You are here
├── mock-coral-server.js         # Test server (no setup needed)
├── .env.example                 # Environment template
├── extension/                   # VS Code extension
│   ├── src/                     # TypeScript source
│   └── package.json             # Extension manifest
├── docs/                        # Documentation
│   ├── QUICK_START.md          # 5-minute setup guide
│   ├── TOKEN_SETUP.md          # How to get API tokens
│   └── CORAL_INSTALLATION.md   # Coral server setup
└── demo/                        # Examples
    ├── example-output.md        # Sample results
    └── setup-guide.md           # Detailed setup
```

## 🎯 Two Ways to Use DevScope

### Option 1: Test with Mock Server (Recommended First)

Perfect for testing without any setup:

```bash
node mock-coral-server.js
```

### Option 2: Production Setup with Real Data

For real GitHub, Slack, and Sentry integration:

1. **Get API Tokens** - See [`docs/TOKEN_SETUP.md`](docs/TOKEN_SETUP.md)
2. **Install Coral** - See [`docs/CORAL_INSTALLATION.md`](docs/CORAL_INSTALLATION.md)
3. **Configure** - Copy `.env.example` to `.env` and fill in your tokens
4. **Run** - Follow [`docs/QUICK_START.md`](docs/QUICK_START.md)

## 📖 Documentation

- **[Quick Start Guide](docs/QUICK_START.md)** - Get running in 5 minutes
- **[Token Setup](docs/TOKEN_SETUP.md)** - How to obtain GitHub, Slack, Sentry tokens
- **[Coral Installation](docs/CORAL_INSTALLATION.md)** - Install and configure Coral MCP server
- **[Example Output](demo/example-output.md)** - See what DevScope shows
- **[Setup Guide](demo/setup-guide.md)** - Detailed configuration instructions

## 🔧 Development

```bash
# Install dependencies
cd extension
npm install

# Compile TypeScript
npm run compile

# Run in development mode
code .
# Press F5 to launch Extension Development Host
```

## 💡 How It Works

1. User invokes `DevScope: Investigate this file` on an open file
2. Extension sends file path to Coral MCP server
3. Coral executes SQL query across GitHub, Slack, and Sentry
4. Results displayed in a webview panel

## 🆘 Troubleshooting

### Mock Server Issues
- **Port in use**: Change port with `PORT=3001 node mock-coral-server.js`
- **Connection refused**: Ensure server is running

### Extension Issues
- **Command not found**: Reload VS Code window (Ctrl+R)
- **No results**: Check Coral server is running at `http://localhost:3000`

See full troubleshooting in [`docs/QUICK_START.md`](docs/QUICK_START.md)

## 📝 License

MIT - See [LICENSE](LICENSE)

## 🤝 Contributing

Contributions welcome! Please open an issue or pull request.

---

**Made with Bob** 🤖