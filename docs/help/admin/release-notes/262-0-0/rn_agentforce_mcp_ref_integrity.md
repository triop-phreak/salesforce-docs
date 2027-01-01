---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a571b7b3958c1d14b9c6c8183ef831009de006d2385583e66a87a8e078be703f
title: Easily Resolve Out-of-Sync MCP Server Registrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_agentforce_mcp_ref_integrity.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_mcp_ref_integrity.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b046b5687bb43e862c68f175e91100547ecb536ba78f4f6927790d0c3f8bf70b
description: MCP server providers own their servers and can change server and tool settings at any time. Server-side changes make your current registration settings out of sync, which can adversely affect agents that rely on those MCP server tools. Agentforce now monitors and identifies these discrepancies. It flags a registered MCP server or tool as Out of Sync, and notifies an admin to take corrective action.
products:
  - Cross Cloud
release: "262"
---
# Easily Resolve Out-of-Sync MCP Server Registrations

MCP server providers own their servers and can change server and tool settings at any time. Server-side changes make your current registration settings out of sync, which can adversely affect agents that rely on those MCP server tools. Agentforce now monitors and identifies these discrepancies. It flags a registered MCP server or tool as Out of Sync, and notifies an admin to take corrective action.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions.

**When:** This change is available on a rolling basis starting the week of July 17, 2026.

**How:** Server-level issues arise when the MCP server can’t be found, authentication fails, or the server returns an error. Tool-level issues arise when the tool’s input or output schema changed, its description changed, or it’s no longer available.

If detected, Agentforce sends an email message that identifies the issue, lists affected agents, and suggests steps to resolve the discrepancy.

![Email notification for MCP server authentication failure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_agentforce_mcp_ref_integrity_email.png)

In Agentforce Registry, the Out of Sync status under Connection Health indicates a configuration mismatch.

![Streamed progress and live reasoning updates.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_agentforce_mcp_ref_integrity_health_indicator.png)

Synchronize the registry with MCP server and tool settings as appropriate. You can't delete an MCP server or remove an allowlisted tool while an agent still references it. Agentforce Registry lists the dependent agents so you can update those agents first.

#### See Also

- [Resolve Out-of-Sync MCP Server Issues](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_update.htm&type=5&language=en_US)