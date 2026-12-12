#!/usr/bin/env node
/**
 * Toonderly (AI Cartoon Generator) stdio MCP bridge.
 * Forwards newline-delimited JSON-RPC 2.0 requests from stdin to the
 * stateless Streamable HTTP MCP endpoint at https://aicartoongenerator.io/api/mcp.
 */

import readline from 'node:readline';

const BASE_URL = (
  process.env.TOONDERLY_API_BASE_URL || 'https://aicartoongenerator.io'
).replace(/\/$/, '');
const MCP_URL = `${BASE_URL}/api/mcp`;
const API_KEY = process.env.TOONDERLY_API_KEY || '';

function send(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

async function handleLine(rawLine) {
  const line = rawLine.trim();
  if (!line) return;

  let message;
  try {
    message = JSON.parse(line);
  } catch {
    send({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error' },
    });
    return;
  }

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  if (API_KEY) {
    headers.Authorization = `Bearer ${API_KEY}`;
  }

  try {
    const response = await fetch(MCP_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(message),
    });

    if (response.status === 202 || response.status === 204) {
      return;
    }

    const text = await response.text();
    if (!text.trim()) {
      return;
    }

    try {
      const parsed = JSON.parse(text);
      send(parsed);
    } catch {
      send({
        jsonrpc: '2.0',
        id: message.id ?? null,
        error: {
          code: -32603,
          message: `Upstream returned non-JSON response (HTTP ${response.status})`,
        },
      });
    }
  } catch (error) {
    send({
      jsonrpc: '2.0',
      id: message.id ?? null,
      error: {
        code: -32603,
        message:
          error instanceof Error
            ? `Failed to reach ${MCP_URL}: ${error.message}`
            : `Failed to reach ${MCP_URL}`,
      },
    });
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

rl.on('line', (line) => {
  void handleLine(line);
});
