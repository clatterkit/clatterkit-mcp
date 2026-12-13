#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Clatterkit
//
// A tiny stdio bridge to the hosted Clatterkit MCP server, for MCP clients that can only
// start local (stdio) servers. It reads JSON-RPC messages, one per line, from stdin, POSTs
// them to the hosted endpoint (Streamable HTTP), and writes the replies to stdout.
// No dependencies, no keys: it uses the no-sign-in endpoint https://clatterkit.com/mcp/sounds.
//
// Usage: npx -y github:clatterkit/clatterkit-mcp [url]
//        (or set CLATTERKIT_MCP_URL). Logs go to stderr.

import { createInterface } from "node:readline";

const URL_ = process.argv[2] || process.env.CLATTERKIT_MCP_URL || "https://clatterkit.com/mcp/sounds";
const VERSION = "1.0.0";
let session = null;
let protocol = null;
let queue = Promise.resolve();

const log = (...a) => console.error("[clatterkit-mcp]", ...a);
const send = (msg) => process.stdout.write(JSON.stringify(msg) + "\n");

function emit(text) {
  const data = JSON.parse(text);
  for (const m of Array.isArray(data) ? data : [data]) {
    if (m?.result?.protocolVersion && m.result.serverInfo) protocol = m.result.protocolVersion;
    send(m);
  }
}

async function forward(msg) {
  const headers = {
    "content-type": "application/json",
    accept: "application/json, text/event-stream",
    "user-agent": "clatterkit-mcp-bridge/" + VERSION,
  };
  if (session) headers["mcp-session-id"] = session;
  if (protocol) headers["mcp-protocol-version"] = protocol;
  const res = await fetch(URL_, { method: "POST", headers, body: JSON.stringify(msg) });
  const sid = res.headers.get("mcp-session-id");
  if (sid) session = sid;
  if (res.status === 401) {
    throw new Error("This endpoint needs sign-in, which the stdio bridge does not do. Use https://clatterkit.com/mcp/sounds, or connect to /mcp/all-access from a client with remote MCP support.");
  }
  if (res.status === 202 || res.status === 204) return;
  const body = await res.text();
  if (!res.ok && !body.trim().startsWith("{")) throw new Error("HTTP " + res.status);
  const type = res.headers.get("content-type") || "";
  if (type.includes("text/event-stream")) {
    for (const block of body.split(/\r?\n\r?\n/)) {
      const data = block.split(/\r?\n/).filter((l) => l.startsWith("data:")).map((l) => l.slice(5).trimStart()).join("\n");
      if (data) emit(data);
    }
  } else if (body.trim()) {
    emit(body);
  }
}

function handle(line) {
  if (!line.trim()) return;
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
    return;
  }
  // One at a time, so the session id from initialize is used by everything after it.
  queue = queue.then(() => forward(msg)).catch((e) => {
    log(e.message);
    if (msg && msg.id !== undefined && msg.method) send({ jsonrpc: "2.0", id: msg.id, error: { code: -32603, message: e.message } });
  });
}

const rl = createInterface({ input: process.stdin });
rl.on("line", handle);
rl.on("close", async () => {
  await queue;
  if (session) {
    try {
      await fetch(URL_, { method: "DELETE", headers: { "mcp-session-id": session } });
    } catch {}
  }
  process.exit(0);
});
log("connected to " + URL_);
