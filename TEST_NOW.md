# 🚀 Test DevScope Right Now!

No setup, no tokens, no configuration needed. Just 3 steps:

## Step 1: Start Mock Server

Open a terminal in the `devscope` folder:

```bash
node mock-coral-server.js
```

You should see:
```
╔════════════════════════════════════════════════════════════╗
║         Mock Coral MCP Server - DevScope Testing           ║
╚════════════════════════════════════════════════════════════╝

🚀 Server running at: http://localhost:3000
💚 Health check:      http://localhost:3000/health
🔍 MCP endpoint:      http://localhost:3000/mcp
```

**Keep this terminal open!**

## Step 2: Open Extension in VS Code

Open a **new terminal** (keep the first one running):

```bash
cd extension
code .
```

## Step 3: Launch and Test

1. In VS Code, press **F5** (or Run → Start Debugging)
2. A new VS Code window opens (Extension Development Host)
3. In that window, open **any file** (create a test file if needed)
4. Press **Ctrl+Shift+P** (Cmd+Shift+P on Mac)
5. Type: `DevScope: Investigate this file`
6. Press Enter

## ✅ Expected Result

You should see a panel on the right showing:

| Author | Commit | Time | Slack Thread | Sentry Level | Bug |
|--------|--------|------|--------------|--------------|-----|
| Alice Johnson | fix: resolve login timeout issue | 2026-05-30... | Discussion about auth... | error | Login timeout... |
| Bob Smith | feat: add OAuth2 support | 2026-05-28... | OAuth implementation... | warning | OAuth redirect... |
| Carol Davis | refactor: improve error handling | 2026-05-25... | Error handling... | info | Better error... |

## 🎉 Success!

If you see the table above, DevScope is working! The mock server is returning sample data.

## 🔄 Next Steps

Now that you've tested it works, you can:

1. **Keep using the mock server** for development
2. **Set up real Coral** - See [`docs/CORAL_INSTALLATION.md`](docs/CORAL_INSTALLATION.md)
3. **Get API tokens** - See [`docs/TOKEN_SETUP.md`](docs/TOKEN_SETUP.md)
4. **Configure production** - See [`docs/QUICK_START.md`](docs/QUICK_START.md)

## ❌ Troubleshooting

### "Connection refused" error

**Problem:** Extension can't reach the mock server

**Solution:**
1. Check the first terminal - is the mock server still running?
2. Look for the message: `🚀 Server running at: http://localhost:3000`
3. If not running, restart it: `node mock-coral-server.js`

### "Port 3000 already in use"

**Problem:** Another app is using port 3000

**Solution:**
```bash
# Use a different port
PORT=3001 node mock-coral-server.js
```

Then update [`extension/src/coralClient.ts`](extension/src/coralClient.ts) line 28:
```typescript
const response = await fetch('http://localhost:3001/mcp', {
```

### Extension doesn't start

**Problem:** VS Code can't launch the extension

**Solution:**
1. Make sure you're in the `extension` folder
2. Run: `npm install`
3. Run: `npm run compile`
4. Try F5 again

### Command not found

**Problem:** "DevScope: Investigate this file" doesn't appear

**Solution:**
1. Reload the Extension Development Host window (Ctrl+R / Cmd+R)
2. Check the Debug Console for errors
3. Verify `package.json` has the command registered

## 💬 Need Help?

- Check the [README.md](README.md) for full documentation
- Review [docs/QUICK_START.md](docs/QUICK_START.md) for detailed setup
- Open an issue on GitHub with your error message

---

**That's it! You're now testing DevScope with zero configuration.** 🎊