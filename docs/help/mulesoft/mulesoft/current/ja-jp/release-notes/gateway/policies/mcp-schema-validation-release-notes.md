---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f9d3db5846208649d66b9cf4dac0ae95b6fcdfed02cc2424345d800c7e85f780
title: MCP Schema Validation
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/gateway/policies/mcp-schema-validation-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/gateway/policies/mcp-schema-validation-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8e01d8f60c983c61f59361e887231e5e46629f2a0bf0a461053055d51980056c
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# MCP Schema Validation

The MCP Schema Validation policy validates MCP requests to ensure they conform to the MCP specification

For configuration details, see [MCP Schema Validation Policy](https://docs.mulesoft.com/gateway/latest/policies-included-mcp-schema-validation).

## [](#september-2-2026)September 2, 2026

### Fixed Issues

- MCP Schema Validation policy definition and implementation version 1.3.0 is now supported by Omni Gateway.
- The policy no longer rejects valid MCP methods from the MCP `2025-06-18` and `2025-11-25` specifications. These methods are now correctly recognized:
    
    - `elicitation/create`
    - `sampling/createMessage`
    - `roots/list`
    - `notifications/message`
    - `notifications/resources/list_changed`
    - `notifications/resources/updated`
    - `notifications/prompts/list_changed`
    - `notifications/tools/list_changed`
    - `notifications/elicitation/complete`

## [](#august-10-2026)August 10, 2026

### What’s New

- MCP Schema Validation policy definition and implementation version 1.2.0 is now supported by Omni Gateway.
- Added the **Tool Poisoning Detection** parameter, which detects tool-poisoning attacks against MCP `tools/list` responses by pinning the trusted tool set from the API’s Anypoint Exchange asset and comparing every backend `tools/list` response against it.

## [](#may-20-2026)May 20, 2026

### What’s New

- MCP Schema Validation policy implementation version 1.1.2 is now supported by Omni Gateway.

## [](#april-20-2026)April 20, 2026

### What’s New

- MCP Schema Validation policy definition version 1.1.1 is now supported by Omni Gateway.