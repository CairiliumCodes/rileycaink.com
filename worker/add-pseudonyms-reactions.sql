-- Apply once to the existing rileycaink_guestbook D1 database.
-- Original visitor names remain in messages.name. pseudonym is an admin-only override.
ALTER TABLE messages ADD COLUMN pseudonym TEXT;

-- Reactions are per browser installation, not accounts or visitor profiles.
CREATE TABLE IF NOT EXISTS reactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  message_id INTEGER NOT NULL,
  client_hash TEXT NOT NULL,
  emoji TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(message_id, client_hash, emoji),
  FOREIGN KEY(message_id) REFERENCES messages(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_reactions_message ON reactions(message_id);
