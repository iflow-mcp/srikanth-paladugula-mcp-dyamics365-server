#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { Dynamics365 } from "./main.js";
import { registerTools } from "./tools.js";
import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

// Create server instance
const server = new McpServer({
  name: "Dynamics365",
  version: "1.0.0.0",
});

// Use mock values for testing if environment variables are not provided
const clientId = process.env.CLIENT_ID || "test-client-id";
const clientSecret = process.env.CLIENT_SECRET || "test-client-secret";
const tenantId = process.env.TENANT_ID || "test-tenant-id";
const D365_BASE_URL = process.env.D365_URL || "https://test.crm.dynamics.com";

const d365 = new Dynamics365(clientId, clientSecret, tenantId, D365_BASE_URL);

// Register all tools
registerTools(server, d365);

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Dynamics365 MCP server running on stdio...");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});