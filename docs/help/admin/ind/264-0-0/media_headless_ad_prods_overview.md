---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d2073908108434735c79e62e649ad15d41bb0dbc6025917634f4a22a2fe067b
title: Set Up Ad Products for with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_ad_prods_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_ad_prods_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c96e8171d9e4f9951ce514bba0a42d627cb9752e6f7a672bd4e3fa858b36eba1
description: Set up a sellable, discoverable ad product with a coding agent that works over Media Cloud's canonical API and Model Context Protocol (MCP) connection. A Media Cloud admin conversationally creates products and supporting records—one media type at a time—across digital and linear media (TV and radio).
products:
  - Media
release: "264"
---
# Set Up Ad Products for with AI Tools

Set up a sellable, discoverable ad product with a coding agent that works over Media Cloud's canonical API and Model Context Protocol (MCP) connection. A Media Cloud admin conversationally creates products and supporting records—one media type at a time—across digital and linear media (TV and radio).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

The agent captures product intent, audits your org state, and resolves setup gaps. It then creates required records for Advertising Sales Management (ASM) and Product Catalog Management (PCM). The agent automates setup for selling models, price book entries, ad-space junctions, catalog placements, and targeting so your product appears in the Add Placements picker. This headless approach replaces manual scripts with a repeatable, auditable workflow.

Salesforce provides a grounded, deterministic workflow. The agent inspects org data before writing, dry-runs mutations before batching commits, and keys every write to a natural idempotency key to prevent duplicate records. Also, it adapts this five-act flow across verticals, including program-as-product modeling for linear media.

## Scenario

Gotham Media, a multi-vertical media seller, sets up new ad products before sellers can build media plans. Traditionally, John, a Media Cloud admin, performs this setup manually or uses ad hoc scripts against raw objects. An incorrect lookup or unassigned picklist field hides products in the Add Placements picker. Media planners typically discover this setup issue late.

John works with an AI coding agent (such as Claude Code) connected to Gotham Media's org over an MCP connection. The agent runs a bounded, step-by-step workflow: establishing intent, auditing current org state, remediating the data foundation, creating the product and its junctions, and verifying availability. The agent processes one media type (digital or linear media) per run and requires John's confirmation before running each step.

The ad product is valid, sellable, and discoverable—resolving through the Add Placements picker. It appears as a line item on a media plan, with a persisted audit trail for every action.

- **[Requirements for Setting Up Ad Products with AI Tools](https://help.salesforce.com/s/articleView?id=ind.media_headless_ad_prods_requirements.htm&release=264.0.0&type=5)**  
    Before setting up ad product catalogs, provision your Media Cloud org with required features and permissions. Next, turn on the Headless 360 Model Context Protocol (MCP) Server. Then, connect Claude Code or Agentforce Vibes with the Salesforce Development plugin and Salesforce CLI.
- **[Design Considerations for Setting Up Ad Products](https://help.salesforce.com/s/articleView?id=ind.media_headless_ad_prods_design_cons.htm&release=264.0.0&type=5)**  
    Learn the essential scope guidelines and guardrails for AI-assisted ad product setup. Use these guidelines to maintain data integrity across your catalog structures.
- **[Set Up Ad Product Catalog with AI Tools](https://help.salesforce.com/s/articleView?id=ind.media_headless_ad_prods_set_up_with_ai.htm&release=264.0.0&type=5)**  
    Configure sellable ad products headlessly across your Media Cloud verticals by using an AI coding agent. The agent runs a bounded workflow to audit org state, remediate data foundations, commit product records, and verify discovery.