---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7fa86b5725e0c65bd431d9a58d41a1c315fee2ee32569eb5a37e2fc03d9a78fb
title: MCP Schema Validation
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/gateway/policies/mcp-schema-validation-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/gateway/policies/mcp-schema-validation-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d24742023c00cb14fbfefc1ff4993aa785843d8eae6d76898128ba92460ff9a3
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: release notes, omni gateway, policies, mcp schema validation
---

# MCP Schema Validation

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The MCP Schema Validation policy validates MCP requests to ensure they conform to the MCP
specification

For configuration details, see
[MCP Schema Validation Policy](https://docs.mulesoft.com/gateway/latest/policies-included-mcp-schema-validation).

## September 2, 2026

### Fixed Issues

- MCP Schema Validation policy definition and implementation version 1.3.0 is now supported by Omni
  Gateway.

- The policy no longer rejects valid MCP methods from the MCP `2025-06-18` and `2025-11-25`
  specifications. These methods are now correctly recognized:

  - `elicitation/create`

  - `sampling/createMessage`

  - `roots/list`

  - `notifications/message`

  - `notifications/resources/list_changed`

  - `notifications/resources/updated`

  - `notifications/prompts/list_changed`

  - `notifications/tools/list_changed`

  - `notifications/elicitation/complete`

## August 10, 2026

### What’s New

- MCP Schema Validation policy definition and implementation version 1.2.0 is now supported by Omni
  Gateway.

- Added the **Tool Poisoning Detection** parameter, which detects tool-poisoning attacks against MCP
  `tools/list` responses by pinning the trusted tool set from the API’s Anypoint Exchange asset and
  comparing every backend `tools/list` response against it.

## May 20, 2026

### What’s New

- MCP Schema Validation policy implementation version 1.1.2 is now supported by Omni Gateway.

## April 20, 2026

### What’s New

- MCP Schema Validation policy definition version 1.1.1 is now supported by Omni Gateway.
