---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2c8c0496bc68fb6c81ddcf94e837ae9282ddd9d996e7468d54f585bb62e92584
title: MCP Support
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/gateway/policies/mcp-support-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/gateway/policies/mcp-support-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 89becaff236762ea126915aef9c64f8d176b5e3239fdbb64c97a541900cdca1d
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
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
[MCP Support Policy](https://docs.mulesoft.com/gateway/latest/policies-included-mcp-support).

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
