# DevScope Example Output

This document shows example output from the DevScope extension when investigating a file.

## Sample Investigation Results

When you run `DevScope: Investigate this file` on a file like `src/auth/login.ts`, you might see results like:

### Investigation Results for login.ts

| Author | Commit | Time | Slack Thread | Sentry Level | Bug |
|--------|--------|------|--------------|--------------|-----|
| Alice Johnson | fix: resolve login timeout issue | 2026-05-30T14:23:45Z | Discussion about auth timeouts | error | Login timeout after 30s |
| Bob Smith | feat: add OAuth2 support | 2026-05-28T09:15:22Z | OAuth implementation planning | warning | OAuth redirect fails |
| Carol Davis | refactor: improve error handling | 2026-05-25T16:42:11Z | Error handling improvements | info | Better error messages needed |

## What This Shows

The investigation correlates:

1. **GitHub Commits** - Who changed the file and what they did
2. **Slack Discussions** - Team conversations about those changes (matched by commit SHA)
3. **Sentry Issues** - Production errors related to the file (matched by file path)

## Use Cases

### Debugging Production Issues
When you see an error in Sentry, investigate the related file to see:
- Recent changes that might have caused it
- Team discussions about similar issues
- Historical context

### Code Review
Before reviewing a PR, investigate changed files to understand:
- Why changes were made
- Related bugs or issues
- Team discussions about the approach

### Onboarding
New team members can investigate files to learn:
- Who owns different parts of the codebase
- Common issues and how they were resolved
- Team communication patterns

## Empty Results

If you see "No results found", it could mean:
- The file hasn't been committed to GitHub yet
- No Slack messages mention the commit SHAs
- No Sentry issues reference the file path
- The Coral MCP server isn't properly configured

## Next Steps

1. Ensure your Coral MCP server is running
2. Configure GitHub, Slack, and Sentry data sources
3. Try investigating a file with known history
4. Check the VS Code Developer Console for detailed logs