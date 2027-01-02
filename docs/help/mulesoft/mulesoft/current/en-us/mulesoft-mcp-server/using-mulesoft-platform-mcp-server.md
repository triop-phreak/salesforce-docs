---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ee8b08c6ce76ca8fc57dcee2eeeb001945689972889d391eecec30064d7e2868
title: Using MuleSoft Platform MCP Server
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mulesoft-mcp-server/using-mulesoft-platform-mcp-server.md
canonical_url: https://docs.mulesoft.com/mulesoft-mcp-server/using-mulesoft-platform-mcp-server
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 05a07a15e4154b346306ef78684438db99170a4cd1a9cd22c16128860ac403ab
description: MuleSoft Documentation Site
products:
  - MuleSoft MCP Servers
latest: true
---
---
product: MuleSoft MCP Servers
---

# Using MuleSoft Platform MCP Server

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Get governed access to your entire agentic landscape, including APIs, agents, MCP servers, and LLMs,
to accelerate production-ready AI at scale using MuleSoft Platform MCP Server. Use it to you scan,
discover, govern, and monitor services across the infrastructure you already run. Integrations with
MuleSoft Vibes or various AI clients, including Claude, Windsurf, and Cursor enables you to access
your assets wherever you want.

To learn more about how to set up MuleSoft Platform MCP Server, see
[Getting Started with MuleSoft Platform MCP Server](https://docs.mulesoft.com/mulesoft-mcp-server/getting-started-platform).

To learn more about MuleSoft Platform MCP Server tools, see
[MuleSoft Platform MCP Server Tool Reference](https://docs.mulesoft.com/mulesoft-mcp-server/reference-mcp-tools-platform).

## Before You Begin

Before you get started, make sure you complete the setup and configuration steps, including
permissions, in [Getting Started with MuleSoft Platform MCP Server](https://docs.mulesoft.com/mulesoft-mcp-server/getting-started-platform).

## Example: Applying Policies Across MuleSoft Platform

1.  From your IDE or AI assistant, authenticate into your org.

2.  In the prompt field, ask the agent to apply a policy to a specific API.

For example, use this prompt: `Help me set up a rate-limiting policy on my Stripe API.`

The agent calls `prepare_policy_creation` to fetch available policies for the target API instance:

```json
{
  "name": "prepare_policy_creation",
  "arguments": {
    "organization_id": "<organization_id>",
    "asset_id": "<asset_id>",
    "policy_name_hint": "rate-limiting"
  }
}
```

This returns a list of applicable policies for the target API instance. The user selects a policy,
and the agent calls `get_policy_template_form` to present configuration options. After the user
specifies the policy configuration, the agent calls `apply_policy_to_instance` to apply the policy
immediately.

## Example Prompts

Use prompts like these to explore key platform workflows:

- Search and browse: `Show me all payment-related APIs across my organization.`

- Govern and secure:
  `Create a governance strategy that applies a PII detection policy to all customer-facing agents.`

- Monitor and analyze: `Which LLMs consumed the most requests last week?`
