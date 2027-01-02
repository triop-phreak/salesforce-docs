---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c6a2034ff52c20f1e132e14c36106dc9340cb053fcde49bdab6f5a67a9455d92
title: MCP Support
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/gateway/policies/mcp-support-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/gateway/policies/mcp-support-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9ea0e90d715dd9b30f42ae46193660e5828f9afa82d912e2622cad7207fc2e2d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# MCP Support

The MCP Support policy adds MCP support to an Omni Gateway MCP server instance. This policy is required for your MCP server instance to function properly.

For configuration details, see [MCP Support Policy](https://docs.mulesoft.com/gateway/latest/policies-included-mcp-support).

## [](#august-12-2026)August 12, 2026

### What’s New

- MCP Support policy definition and implementation version 1.1.1 is now supported by Omni Gateway.
- Added the **Inject MCP Element Headers** parameter, which injects the MCP primitive as request headers for downstream policy use. The policy sets `x-ms-mcp-element-id` to the identifier and `x-ms-mcp-element-type` to the kind (`tool`, `prompt`, or `resource`).

## [](#june-08-2026)June 08, 2026

### What’s New

- MCP Support policy implementation version 1.0.9 is now supported by Omni Gateway.

## [](#april-20-2026)April 20, 2026

### What’s New

- MCP Support policy definition version 1.0.1 is now supported by Omni Gateway.