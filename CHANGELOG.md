# Change Log

All notable changes to the "DevScope" extension will be documented in this file.

## [0.0.1] - 2026-05-31

### Added
- Initial release of DevScope
- Cross-platform file investigation across GitHub, Slack, and Sentry
- Coral SQL integration for unified queries
- Webview panel for displaying investigation results
- Command: `DevScope: Investigate this file`
- Support for correlating commits, Slack discussions, and Sentry issues
- Loading state with spinner animation
- Responsive table view for results
- VS Code theme integration for consistent UI

### Features
- Query GitHub commits by file path
- JOIN with Slack messages mentioning commit SHAs
- JOIN with Sentry issues related to file paths
- Display author, commit message, timestamp, Slack threads, and bug details
- Limit results to 10 most recent commits

### Technical
- TypeScript implementation
- Node-fetch for HTTP requests to Coral MCP server
- Modular architecture with separate client and UI components
- Error handling for network failures and empty results