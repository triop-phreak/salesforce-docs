---
product: Release Notes
version: master
keywords: release notes, omni gateway, policies, mcp support
---

# MCP Support

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The MCP Support policy adds MCP support to an Omni Gateway MCP server instance. This policy is
required for your MCP server instance to function properly.

For configuration details, see
[MCP Support Policy](../../../gateway/latest/policies-included-mcp-support).

## August 12, 2026

### What’s New

- MCP Support policy definition and implementation version 1.1.1 is now supported by Omni Gateway.

- Added the **Inject MCP Element Headers** parameter, which injects the MCP primitive as request
  headers for downstream policy use. The policy sets `x-ms-mcp-element-id` to the identifier and
  `x-ms-mcp-element-type` to the kind (`tool`, `prompt`, or `resource`).

## June 08, 2026

### What’s New

- MCP Support policy implementation version 1.0.9 is now supported by Omni Gateway.

## April 20, 2026

### What’s New

- MCP Support policy definition version 1.0.1 is now supported by Omni Gateway.
