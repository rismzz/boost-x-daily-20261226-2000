// Boxing Day edition, 26 December 2026: the posts themselves live on X.
// Four at most, each quoting or answering a distinct fresh @makefunai
// post. This file is only the envelope checker — it reads POSTS.json,
// confirms the addresses look like one person's real X posts, and hands
// the file onward untouched, byte for byte. Node 22, stdlib, offline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function reject(reason: string): never {
  console.error(`bad POSTS.json — ${reason}`);
  process.exit(1);
}

let envelope: Buffer;
try {
  envelope = readFileSync(join(sourceDir, "POSTS.json"));
} catch {
  reject(`nothing readable at ${join(sourceDir, "POSTS.json")}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(envelope.toString("utf8"));
} catch {
  reject("the file is not JSON");
}

if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  reject('want an object shaped like {"posts":[...]}');
}
const strayKeys = Object.keys(parsed as object).filter((key) => key !== "posts");
if (strayKeys.length > 0) {
  reject(`only "posts" belongs at the top level, also found: ${strayKeys.join(", ")}`);
}
const list = (parsed as Record<string, unknown>).posts;
if (!Array.isArray(list)) reject('"posts" must be an array, even for a single post');
if (list.length === 0 || list.length > 4) {
  reject(`the bounty takes 1-4 posts, this file names ${list.length}`);
}

const ADDRESS =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(?:[?#].*)?$/;

// Paths X reserves for its own screens are never usernames, so an address
// like x.com/search/status/... is a paste error, not somebody's post.
const X_SCREENS = new Set([
  "bookmarks", "communities", "compose", "explore", "hashtag", "home",
  "i", "intent", "jobs", "lists", "login", "messages", "notifications",
  "premium", "privacy", "search", "settings", "share", "signup", "tos",
  "verified",
]);

const idsAlreadyNamed = new Set<string>();
let author: string | undefined;

for (const entry of list) {
  if (typeof entry !== "string") reject("each address must be a string");
  if (entry !== entry.trim() || entry === "") {
    reject(`address padded with whitespace: ${JSON.stringify(entry)}`);
  }
  if (/placeholder/i.test(entry) || entry.includes("<") || entry.includes(">")) {
    reject(`still a placeholder, swap in a real post: ${entry}`);
  }
  const match = ADDRESS.exec(entry);
  if (!match) reject(`not an X post address: ${entry}`);
  const handle = match[1].toLowerCase();
  const statusId = match[2];
  if (handle === "makefunai") {
    reject("the entrant posts these, @makefunai does not");
  }
  if (X_SCREENS.has(handle)) {
    reject(`"${handle}" is a screen inside X, not an account: ${entry}`);
  }
  if (statusId.length < 5) reject(`status id too short to be real: ${entry}`);
  if (/^0+$/.test(statusId)) reject(`placeholder status id: ${entry}`);
  if (idsAlreadyNamed.has(statusId)) reject(`status ${statusId} named twice`);
  idsAlreadyNamed.add(statusId);
  if (author === undefined) author = handle;
  else if (author !== handle) {
    reject(`one account only — found @${author} and @${handle}`);
  }
}

mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "POSTS.json"), envelope);
console.log(`ok: ${list.length} post(s) by @${author}, copied unchanged.`);
