---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abe435e48818389464513702476655a6932a4c06d300355e954602995491ba2a
title: Tariff Comparison Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_tariff_comparison_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_tariff_comparison_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6e0bdfc40c6d5fe21b7574e8a593dda7311f9ce6b4d859731d709b4f6fcc68f
description: Before you set up tariff comparison with AI tools, confirm that your org has the required products, permissions, licenses, and a supported edition. You also need admin credentials, the Salesforce CLI, and an AI coding agent such as Claude Code or Agentforce Vibes to run the tariff-comparison-setup recipe.
products:
  - Energy and Utilities
release: "264"
---
# Tariff Comparison Requirements

Before you set up tariff comparison with AI tools, confirm that your org has the required products, permissions, licenses, and a supported edition. You also need admin credentials, the Salesforce CLI, and an AI coding agent such as Claude Code or Agentforce Vibes to run the tariff-comparison-setup recipe.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

**Prerequisites**

- [Set up your org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html) for the Salesforce Hosted MCP Servers.
- Activate the [Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- [Connect your coding agents](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html).
- Access to a Salesforce Energy & Utilities org with all necessary licenses.
- Login URL and admin credentials for the target org.
- Access to an AI agent tool configured to run the setup skill (for example, Claude Code or Agentforce Vibes running the setup skill that executes the **_tariff-comparison-setup_** Setup Operation Recipe (SOR) files).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted Model Context Protocol (MCP) servers.
- Salesforce CLI

**Products and features**

- Energy & Utilities Sales
- Revenue Management
- Salesforce Pricing
- Context Service
- Digital Experience
- Tariff Comparison feature

**Permissions**

- View Setup and Configuration
- Modify All Data or Customize Application
- Assign Permission Sets
- Manage Users
- Manage Profiles and Permission Sets
- Customize Application

## Suggested Technology and Experience

To run this setup, an admin directs an AI coding agent, such as Claude Code or Agentforce Vibes, that calls headless Salesforce setup APIs. The tested workflow uses Claude or Agentforce Vibes as the agent. When a headless metadata call isn't available, the workflow falls back to the Salesforce CLI. See Agentic Tips for the fallback prompt.

The workflow relies on these components:

   
| Component | Purpose | Availability | Required |
| --- | --- | --- | --- |
| Coding agent (Claude Code or Agentforce Vibes) | Reads org state and executes the setup steps | Yes | Yes |
| Headless Model Context Protocol (MCP) server | Exposes the headless setup/metadata routes the agent calls | Yes | Yes |
| Headless metadata skill (SOR steps that call the `/headless/metadata` route) | Applies setup metadata during the workflow | Yes | Yes |
| Tariff Comparison recipe (`tariff-comparison-setup`) | Drives the tariff comparison setup path | Yes | Yes |
| Salesforce CLI (`sf`) | Fallback to deploy metadata when a headless route is unavailable | Yes | Conditional (fallback) |

## Agentic Tips

- **Interaction pattern:** Have the agent read the org state first, confirm prerequisites, then change order, and finish by verifying the end state and producing a handoff summary.
- **Context to provide:** org details, Energy & Utilities license visibility, and setup access for the relevant nodes. Never paste credentials into a prompt.