import * as vscode from 'vscode';
import { investigateFile, FileInvestigation } from './coralClient';
import * as path from 'path';

export async function showPanel(context: vscode.ExtensionContext, filePath: string): Promise<void> {
  const fileName = path.basename(filePath);
  
  const panel = vscode.window.createWebviewPanel(
    'devscope',
    `DevScope: ${fileName}`,
    vscode.ViewColumn.Two,
    {
      enableScripts: true,
      retainContextWhenHidden: true
    }
  );

  // Show loading state
  panel.webview.html = getLoadingHtml();

  try {
    // Fetch investigation data
    const results = await investigateFile(filePath);

    // Update with results
    panel.webview.html = getResultsHtml(results, fileName);
  } catch (error) {
    // Show error state
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    panel.webview.html = getErrorHtml(errorMessage, fileName);
  }
}

function getLoadingHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DevScope</title>
  <style>
    body {
      background-color: var(--vscode-editor-background);
      color: var(--vscode-foreground);
      font-family: var(--vscode-font-family);
      padding: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
    }
    .spinner {
      border: 4px solid var(--vscode-editor-foreground);
      border-top: 4px solid var(--vscode-button-background);
      border-radius: 50%;
      width: 40px;
      height: 40px;
      animation: spin 1s linear infinite;
    }
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    .loading-text {
      margin-top: 20px;
      text-align: center;
    }
  </style>
</head>
<body>
  <div>
    <div class="spinner"></div>
    <div class="loading-text">Investigating file across GitHub, Slack, and Sentry...</div>
  </div>
</body>
</html>`;
}

function getResultsHtml(results: FileInvestigation[], fileName: string): string {
  const tableRows = results.length > 0
    ? results.map(r => `
      <tr>
        <td>${escapeHtml(r.author_name)}</td>
        <td>${escapeHtml(r.commit_msg)}</td>
        <td>${escapeHtml(r.committed_at)}</td>
        <td>${escapeHtml(r.slack_thread)}</td>
        <td>${escapeHtml(r.sentry_level)}</td>
        <td>${escapeHtml(r.bug_title)}</td>
      </tr>
    `).join('')
    : '<tr><td colspan="6" style="text-align: center; padding: 20px;">No results found</td></tr>';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DevScope Results</title>
  <style>
    body {
      background-color: var(--vscode-editor-background);
      color: var(--vscode-foreground);
      font-family: var(--vscode-font-family);
      padding: 20px;
    }
    h1 {
      font-size: 18px;
      margin-bottom: 20px;
      color: var(--vscode-foreground);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      background-color: var(--vscode-editor-background);
    }
    th, td {
      padding: 10px;
      text-align: left;
      border-bottom: 1px solid var(--vscode-panel-border);
    }
    th {
      background-color: var(--vscode-editor-background);
      font-weight: bold;
      color: var(--vscode-foreground);
      position: sticky;
      top: 0;
    }
    tr:hover {
      background-color: var(--vscode-list-hoverBackground);
    }
    .no-results {
      text-align: center;
      padding: 40px;
      color: var(--vscode-descriptionForeground);
    }
  </style>
</head>
<body>
  <h1>Investigation Results for ${escapeHtml(fileName)}</h1>
  <table>
    <thead>
      <tr>
        <th>Author</th>
        <th>Commit</th>
        <th>Time</th>
        <th>Slack Thread</th>
        <th>Sentry Level</th>
        <th>Bug</th>
      </tr>
    </thead>
    <tbody>
      ${tableRows}
    </tbody>
  </table>
</body>
</html>`;
}

function getErrorHtml(errorMessage: string, fileName: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DevScope Error</title>
  <style>
    body {
      background-color: var(--vscode-editor-background);
      color: var(--vscode-foreground);
      font-family: var(--vscode-font-family);
      padding: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
    }
    .error-container {
      text-align: center;
      max-width: 600px;
    }
    .error-icon {
      font-size: 48px;
      color: var(--vscode-errorForeground);
      margin-bottom: 20px;
    }
    h1 {
      font-size: 20px;
      margin-bottom: 10px;
      color: var(--vscode-errorForeground);
    }
    .error-message {
      color: var(--vscode-descriptionForeground);
      margin-bottom: 20px;
      line-height: 1.5;
    }
    .troubleshooting {
      text-align: left;
      background-color: var(--vscode-textBlockQuote-background);
      border-left: 4px solid var(--vscode-textBlockQuote-border);
      padding: 15px;
      margin-top: 20px;
    }
    .troubleshooting h2 {
      font-size: 14px;
      margin-top: 0;
      margin-bottom: 10px;
    }
    .troubleshooting ul {
      margin: 0;
      padding-left: 20px;
    }
    .troubleshooting li {
      margin-bottom: 8px;
    }
  </style>
</head>
<body>
  <div class="error-container">
    <div class="error-icon">⚠️</div>
    <h1>Investigation Failed</h1>
    <div class="error-message">
      <strong>File:</strong> ${escapeHtml(fileName)}<br><br>
      <strong>Error:</strong> ${escapeHtml(errorMessage)}
    </div>
    <div class="troubleshooting">
      <h2>Troubleshooting Steps:</h2>
      <ul>
        <li>Verify the Coral MCP server is running at <code>http://localhost:3000/mcp</code></li>
        <li>Check that GitHub, Slack, and Sentry data sources are configured in Coral</li>
        <li>Ensure the file path exists in your GitHub repository</li>
        <li>Review the VS Code Developer Console for detailed error logs</li>
      </ul>
    </div>
  </div>
</body>
</html>`;
}

function escapeHtml(text: string): string {
  if (!text) return '';
  const map: { [key: string]: string } = {
    '&': '&',
    '<': '<',
    '>': '>',
    '"': '"',
    "'": '&#039;'
  };
  return String(text).replace(/[&<>"']/g, m => map[m]);
}

// Made with Bob
