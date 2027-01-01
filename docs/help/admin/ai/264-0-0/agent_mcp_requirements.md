---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 420da8bcc99095e70176b51851d1f142711ba880cfc57ab80ca40e812f43aa11
title: Requirements for MCP for Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_mcp_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_mcp_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dc4268f0115464392f73af39984983a9f66a39bc54daf7d97bf1e393dbfa621
description: Review the requirements to make sure you’re ready to register and use MCP servers in Agentforce.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Requirements for MCP for Agentforce

Review the requirements to make sure you’re ready to register and use MCP servers in Agentforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

## MCP Server Requirements

MCP for Agentforce has these requirements for MCP servers.

- The MCP server is functional and accessible via network connection.
- The MCP server uses the [Streamable HTTP transport protocol](https://modelcontextprotocol.io/specification/2025-03-26/basic/transports#streamable-http). HTTP+SSE is unsupported.
- Agent types have different supported authentication methods (see [Supported MCP Server Authentication Methods](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_authentication.htm&release=264.0.0&type=5 "Use available authentication methods to register and connect to your MCP server.")). Agentforce Service agents and Agent Employee agents can use either OAuth 2.0 client credentials or No Authentication. Only Agentforce Employee agents can use the Salesforce external credential with per-user authentication. See [Register a Third-Party MCP Server in Agentforce Registry](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_connect_register.htm&release=264.0.0&type=5 "Create a connection to a third-party Model Context Protocol (MCP) server. Allowlist the server tools that you want to use with your agents.").

## Test in a Sandbox Org

Starting in a sandbox org with a new agent so you can safely test your agent’s performance and ensure compatibility. Then when you’re satisfied that your agent performs reliably, recreate your agent in a production org.

## MCP for Agentforce Prerequisites

Before using MCP for Agentforce, complete these prerequisites.

- [Set up Einstein generative AI.](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&release=264.0.0&type=5 "Set up Einstein generative AI to get access to powerful generative AI features.")
- [Create an agent in Agentforce Builder in Agentforce Studio.](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create.htm&release=264.0.0&type=5 "Create intelligent, trusted, and customizable agents for your customers and employees.") Depending on your business requirements, create an Agentforce Service agent or Agentforce Employee agent.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)
    
    Note MCP for Agentforce isn’t supported for agents created in the legacy Agentforce Builder, because of differences in the data model and Atlas reasoning engine.