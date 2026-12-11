CREATE TABLE IF NOT EXISTS contact_rate (visitor TEXT PRIMARY KEY, hits INTEGER NOT NULL, expires INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS contact_rate_expiry ON contact_rate(expires);
