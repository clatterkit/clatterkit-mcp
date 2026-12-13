#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// A minimal MCP client: starts the stdio bridge, lists the tools and runs one search.
// Usage: node examples/search.mjs "door slam"

import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";

const query = process.argv.slice(2).join(" ") || "door slam";
const bridge = spawn(process.execPath, [fileURLToPath(new URL("../bin/clatterkit-mcp.mjs", import.meta.url))], {
  stdio: ["pipe", "pipe", "inherit"],
});
const waiting = new Map();
createInterface({ input: bridge.stdout }).on("line", (line) => {
  const msg = JSON.parse(line);
  waiting.get(msg.id)?.(msg);
});
let next = 1;
function call(method, params) {
  const id = next++;
  bridge.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
  return new Promise((resolve, reject) =>
    waiting.set(id, (m) => (m.error ? reject(new Error(m.error.message)) : resolve(m.result))));
}

const init = await call("initialize", {
  protocolVersion: "2025-06-18",
  capabilities: {},
  clientInfo: { name: "clatterkit-example", version: "1.0.0" },
});
bridge.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
console.log(`Connected to ${init.serverInfo.title} (MCP ${init.protocolVersion})`);

const { tools } = await call("tools/list", {});
console.log(`${tools.length} tools:`);
for (let i = 0; i < tools.length; i += 5) console.log("  " + tools.slice(i, i + 5).map((t) => t.name).join(", "));
console.log();

console.log(`search_sounds "${query}"`);
const res = await call("tools/call", { name: "search_sounds", arguments: { query, limit: 5, free_only: true } });
for (const s of res.structuredContent.results) {
  console.log(`  ${s.name.padEnd(24)} ${String(s.length_seconds).padStart(5)}s  ${s.access.padEnd(5)}  ${s.download_url}`);
}
bridge.stdin.end();
