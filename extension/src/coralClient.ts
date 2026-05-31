import fetch from 'node-fetch';

export interface FileInvestigation {
  author_name: string;
  commit_msg: string;
  committed_at: string;
  slack_thread: string;
  sentry_level: string;
  bug_title: string;
}

const SQL_QUERY = `SELECT
  c.author_name,
  c.message        AS commit_msg,
  c.committed_at,
  s.title          AS slack_thread,
  e.level          AS sentry_level,
  e.title          AS bug_title
FROM github.commits c
JOIN slack.messages s ON s.text LIKE '%' || c.sha || '%'
JOIN sentry.issues e ON e.title LIKE '%' || c.file_path || '%'
WHERE c.file_path = :filePath
ORDER BY c.committed_at DESC
LIMIT 10;`;

export async function investigateFile(filePath: string): Promise<FileInvestigation[]> {
  try {
    const response = await fetch('http://localhost:3000/mcp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: SQL_QUERY,
        parameters: {
          filePath: filePath
        }
      }),
      signal: AbortSignal.timeout(30000) // 30 second timeout
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => 'Unknown error');
      console.error(`Coral MCP request failed: ${response.status} ${response.statusText}`, errorText);
      throw new Error(`MCP server returned ${response.status}: ${response.statusText}`);
    }

    const data = await response.json() as { results?: FileInvestigation[] };
    
    if (!data || typeof data !== 'object') {
      throw new Error('Invalid response format from MCP server');
    }
    
    return data.results || [];
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        console.error('Request timeout: MCP server took too long to respond');
        throw new Error('Request timeout: The investigation took too long. Please try again.');
      }
      console.error('Error investigating file:', error.message);
      throw error;
    }
    console.error('Unknown error investigating file:', error);
    throw new Error('An unexpected error occurred while investigating the file');
  }
}

// Made with Bob
