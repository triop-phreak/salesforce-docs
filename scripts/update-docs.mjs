// Fetch ALL Salesforce docs as .md from developer/salesforce docs mirrors
// (llms-*.txt indexes) and docs.salesforce.com (Help collections, recursive
// llms shards). Runs on GitHub Actions runner IPs. Akamai 403s
// developer.salesforce.com .md pages from those IPs, so developer categories
// are fetched from the docs.salesforce.com/developer/current/en-us/<slug>/
// mirror, falling back to the developer host if a slug has no mirror.
// Only writes files whose content changed, so the bot commit is a clean diff.
// Author: Ben Kinder
// Last modified: 2027-01-01
//
// Usage: RELEASE=264 API_VERSION=68.0 node scripts/update-docs.mjs

import { mkdir, writeFile, readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const RELEASE = process.env.RELEASE || "264";
const API_VERSION = process.env.API_VERSION || "68.0";
// Akamai 403s bursts: 12 parallel killed the runner in 7s. Keep it gentle
// and retry 403s with backoff instead of dying on the first one.
const CONCURRENCY = 3;

async function fetchText(url, retries = 6) {
  let last;
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return await res.text();
    } catch (error) { last = error; await new Promise(r => setTimeout(r, 2000 * 2 ** attempt)); }
  }
  throw last;
}

async function fetchBuffer(url, retries = 3) {
  let last;
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (error) { last = error; await new Promise(r => setTimeout(r, 2000 * 2 ** attempt)); }
  }
  throw last;
}

function parseLinks(text, base) {
  const links = [];
  for (const m of text.matchAll(/\[([^\]]*)\]\(([^)\s]+)\)/g)) {
    let url;
    try { url = new URL(m[2], base).href; } catch { continue; }
    if (url.startsWith("http")) links.push({ title: m[1], url });
  }
  return links;
}

async function pool(items, concurrency, fn) {
  let next = 0;
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (next < items.length) { const item = items[next++]; await fn(item); }
  }));
}

async function downloadIfChanged(url, dest) {
  const body = await fetchBuffer(url);
  const hash = createHash("sha256").update(body).digest("hex");
  try {
    const existing = await readFile(dest);
    if (createHash("sha256").update(existing).digest("hex") === hash) return "unchanged";
  } catch {}
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, body);
  return "written";
}

// Walk .txt llms indexes recursively, collecting every .md link.
async function collectMdLinks(startUrl) {
  const seen = new Set();
  const queue = [startUrl];
  const md = new Map();
  while (queue.length) {
    const url = queue.shift();
    if (seen.has(url)) continue;
    seen.add(url);
    let text;
    try { text = await fetchText(url); }
    catch (error) { console.error(`SKIP index ${url}: ${error.message}`); continue; }
    for (const link of parseLinks(text, url)) {
      if (link.url.endsWith(".txt")) queue.push(link.url);
      else if (link.url.endsWith(".md")) md.set(link.url, link.title);
    }
  }
  return [...md.entries()].map(([url, title]) => ({ url, title }));
}

function docRel(url, name) {
  let rel = decodeURIComponent(new URL(url).pathname);
  if (name.startsWith("developer/")) {
    const slug = name.slice("developer/".length);
    const docsPrefix = `/developer/current/en-us/${slug}/`;
    rel = rel.startsWith(docsPrefix) ? rel.slice(docsPrefix.length) : rel.replace(/^\/docs\//, "");
  } else {
    rel = rel.replace(/^\/docs\//, "").replace(/^\/admin\/current\/en-us\//, "");
  }
  return rel;
}

async function fetchCategory(name, indexUrl) {
  const links = await collectMdLinks(indexUrl);
  console.log(`${name}: ${links.length} .md links from ${indexUrl}`);
  let written = 0, unchanged = 0, failed = 0;
  const failureSamples = [];
  await pool(links, CONCURRENCY, async ({ url }) => {
    try {
      const dest = join(ROOT, "docs", name, docRel(url, name));
      if (await downloadIfChanged(url, dest) === "written") written++; else unchanged++;
    } catch (error) {
      failed++;
      if (failureSamples.length < 3) failureSamples.push(error.message);
    }
  });
  if (failed) console.error(`${name}: ${failed} pages failed, e.g. ${failureSamples.join("; ")}`);
  if (links.length && failed === links.length) throw new Error(`all ${links.length} pages failed`);
  console.log(`${name}: written ${written}, unchanged ${unchanged}, failed ${failed}`);
  return { name, index: indexUrl, pages: links.length, written, unchanged, failed };
}

const categories = [];

// Developer: every llms-*.txt index linked from docs/llms.txt. Fetch from the
// docs.salesforce.com mirror first (developer.salesforce.com 403s runner IPs),
// falling back to the developer host for slugs that have no mirror.
const developerIndex = await fetchText("https://developer.salesforce.com/docs/llms.txt");
for (const link of parseLinks(developerIndex, "https://developer.salesforce.com/docs/llms.txt")) {
  if (!/llms-[^/]+\.txt$/.test(link.url)) continue;
  const slug = link.url.split("/").pop().replace(/^llms-/, "").replace(/\.txt$/, "");
  const mirror = `https://docs.salesforce.com/developer/current/en-us/${slug}/llms.txt`;
  try { categories.push(await fetchCategory(`developer/${slug}`, mirror)); }
  catch (error) {
    try { categories.push(await fetchCategory(`developer/${slug}`, link.url)); }
    catch (fallbackError) {
      console.error(`SKIP developer/${slug}: ${error.message} | fallback: ${fallbackError.message}`);
    }
  }
}

// Help: every collection linked from docs.salesforce.com/llms.txt.
const helpIndex = await fetchText("https://docs.salesforce.com/llms.txt");
for (const link of parseLinks(helpIndex, "https://docs.salesforce.com/llms.txt")) {
  if (!link.url.endsWith("/llms.txt")) continue;
  const slug = link.url.split("/").filter(Boolean).at(-2);
  try { categories.push(await fetchCategory(`help/${slug}`, link.url)); }
  catch (error) { console.error(`SKIP help/${slug}: ${error.message}`); }
}
if (!categories.length) throw new Error("every category failed");

const manifest = {
  author: "Ben Kinder",
  lastModified: "2026-12-31",
  release: Number(RELEASE),
  apiVersion: API_VERSION,
  fetched: new Date().toISOString().slice(0, 10),
  categories,
};
await writeFile(join(ROOT, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(JSON.stringify({ fetched: manifest.fetched, totalPages: categories.reduce((n, c) => n + c.pages, 0), categories: categories.length }, null, 2));
