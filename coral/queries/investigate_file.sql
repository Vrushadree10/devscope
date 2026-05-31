SELECT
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
LIMIT 10;

-- Made with Bob
