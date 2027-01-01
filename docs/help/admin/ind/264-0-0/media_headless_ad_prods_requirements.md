---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dec6ac55679463d8e51d2493bb7c4dfd0894b9d3bd8031fd46df17a62a570c22
title: Requirements for Setting Up Ad Products with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_ad_prods_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_ad_prods_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a26365f942551e8f491f428d19f86773420fff08245673e92212833d9448bd6c
description: Before setting up ad product catalogs, provision your Media Cloud org with required features and permissions. Next, turn on the Headless 360 Model Context Protocol (MCP) Server. Then, connect Claude Code or Agentforce Vibes with the Salesforce Development plugin and Salesforce CLI.
products:
  - Media
release: "264"
---
# Requirements for Setting Up Ad Products with AI Tools

Before setting up ad product catalogs, provision your Media Cloud org with required features and permissions. Next, turn on the Headless 360 Model Context Protocol (MCP) Server. Then, connect Claude Code or Agentforce Vibes with the Salesforce Development plugin and Salesforce CLI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Before you begin, make sure that you have:

- Set up your org for the Salesforce Hosted MCP Servers. For information, see [Set up your org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/setup-overview.html).
- Activated the Headless MCP Server. For more information, see [Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
- Connected your coding agents. For more information, see [Connect your coding agents](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html).
- Set up a product classification, catalog, catalog category, selling model, and a price book. The recipe verifies these components but doesn't create them.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note The product record itself is optional before running the recipe. If the product is missing, the tool automatically creates the product record, its selling-model option, and its price book entry. However, the product must be assigned to a catalog category for it to appear in Add Placements.
- Provisioned the Media Cloud org, and verified that standard product classification and catalog records exist for Display, Video, Audio, and Digital Non Media.
- Collected the URL and admin credentials for the target org.
- Configured Claude Code or Agentforce Vibes to run the media-cloud-ad-product-setup Setup Operation Recipe (SOR) files.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note For Claude Code, install the [Salesforce Development plugin](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html), which provides Salesforce-specific skills and org context through hosted MCP servers.
- Installed Salesforce CLI.

Make sure that you have these permissions and permission sets turned on:

- Media Cloud Designer
- Media Cloud Base
- Media Cloud Runtime
- Product Catalog Management Designer
- Salesforce Pricing Run Time User
- Rule Engine Designer
- Rules Engine Runtime

## Suggested Technology and Experience

To run this setup, an admin directs an AI coding agent, such as Claude Code or Agentforce Vibes, that calls headless Salesforce setup APIs. The tested workflow uses Claude Code or Agentforce Vibes as the agent. When a headless metadata call isn't available, the workflow falls back to the Salesforce CLI.

The workflow relies on these components:

   
| Component | Purpose | Availability | Required |
| --- | --- | --- | --- |
| Coding agent (Claude Code or Agentforce Vibes) | Reads org state and runs the setup steps | Yes | Yes |
| Headless Model Context Protocol (MCP) server | Exposes the headless setup and metadata routes that the agent calls | Yes | Yes |
| Headless metadata skill (SOR steps that call the `/headless/metadata` route) | Applies setup metadata during the workflow | Yes | Yes |
| Ad product recipe (`media-cloud-ad-product-setup`) | Drives the ad product setup path | Yes | Yes |
| Salesforce CLI (`sf`) | Fall back to deploy metadata when a headless route is unavailable | Yes | Conditional (fallback) |

## Agentic Tips

Keep these tips in mind when you work with the agent:

- **Interaction pattern:** The agent follows a five-act, confirm-at-each-step flow:
    
    - Establish and confirm intent
    - Read-only audit of current state
    - Remediate each blocker on confirm
    - Create the product and junctions as dry-run → confirm → batched commit, idempotent per natural key
    - Verify the outcome
    
    Ask the agent to inspect first and preview each change before it writes.
- **Approvals:** The resolved intent summary (Act 0); each foundation remediation before commit (Act 2); each product, junction, and targeting write before commit (Act 3).
- **Context to provide:**
    - Target Org and Media Type: Target org credentials and the selected media type
    - Product Architecture: Product scope, classification, catalog, and category definitions
    - Data-Shape Guardrails: Targeting scope, naming rules, attribute policies, and ad-space binding guidelines
- **Credentials:** Don't paste credentials into a prompt.
- **Grounding:** Ground the agent on the authoritative Ad Product Setup Guide so it applies the documented write-time rules and known silent-fail traps.