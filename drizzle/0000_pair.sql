CREATE TABLE pets (id TEXT PRIMARY KEY, owner TEXT NOT NULL, secret TEXT NOT NULL, invite TEXT UNIQUE, until INTEGER, peer TEXT, state TEXT, verifier TEXT, deadline INTEGER, token TEXT, expiry INTEGER, lastai INTEGER DEFAULT 0);
--> statement-breakpoint
CREATE TABLE letters (id TEXT PRIMARY KEY, sender TEXT NOT NULL, recipient TEXT NOT NULL, post TEXT NOT NULL, note TEXT NOT NULL, created INTEGER NOT NULL, acknowledged INTEGER DEFAULT 0);
--> statement-breakpoint
CREATE INDEX receiver ON letters(recipient,created);
