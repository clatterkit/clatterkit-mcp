# Contributing

Thanks for helping. The MCP server itself is hosted by Clatterkit and is not in this repository; this repository holds its documentation, its registry manifest (`server.json`) and a small stdio bridge (`bin/clatterkit-mcp.mjs`).

## Good things to send

- Setup instructions for an MCP client that isn't covered yet, or fixes when a client changes its settings.
- Bug fixes for the stdio bridge.
- Problems with the hosted server: open an issue with the client you use, the tool you called, its arguments and what came back. Security problems go by email instead: see [SECURITY.md](SECURITY.md).

## Working on the bridge

It has no dependencies and needs Node 18 or newer.

```sh
node --check bin/clatterkit-mcp.mjs
printf '%s\n' \
  '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"test","version":"0"}}}' \
  '{"jsonrpc":"2.0","method":"notifications/initialized"}' \
  '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' \
  | node bin/clatterkit-mcp.mjs
```

You should see the `initialize` reply and the list of tools, one JSON message per line.

Never put an API key, token or password in this repository.

By sending a pull request you agree that your contribution is licensed under the MIT License of this repository.
