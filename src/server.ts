import { McpServer } from "@modelcontextprotocol/server";
import { PACKAGE_VERSION, SERVER_NAME, type VerilineConfig } from "./config.js";
import { TOOLS } from "./tools.js";
import type { FetchLike } from "./client.js";

export function createServer(config: VerilineConfig, fetchImpl: FetchLike = fetch): McpServer {
  const server = new McpServer(
    {
      name: SERVER_NAME,
      version: PACKAGE_VERSION,
      title: "Veriline API",
    },
    {
      instructions:
        "Veriline API tools for email deliverability audits, VAT/LEI/IBAN checks, US NPI lookups, " +
        "webpage-to-markdown extraction, and SEC EDGAR financials. " +
        "These call the customer's API.market subscription (or a configured origin). " +
        "Set VERILINE_API_KEY to an API.market subscriber key. " +
        "Oversized markdown pages may set truncated: true and include bytes_processed.",
    },
  );

  const ctx = { config, fetchImpl };

  for (const tool of TOOLS) {
    server.registerTool(
      tool.name,
      {
        title: tool.title,
        description: tool.description,
        inputSchema: tool.schema,
        annotations: tool.annotations,
      },
      async (args) => tool.handler(args, ctx),
    );
  }

  return server;
}
