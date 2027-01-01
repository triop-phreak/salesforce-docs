---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8acb77268fa5af726d0c28bb8a0f0f2274026de64d6255dd26dbea47a2b315c7
title: Build Advertising Inventory Data with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_build_inv_data_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_build_inv_data_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7214536257c01d51b2a51d055731d9726692304498e3f298d65c9940a2190fce
description: A Media Cloud admin uses Claude Code and Agentforce tools to build representative ad inventory data in an org. Instead of performing manual data loads or writing one-off scripts, admins drive the work conversationally and headlessly.
products:
  - Media
release: "264"
---
# Build Advertising Inventory Data with AI Tools

A Media Cloud admin uses Claude Code and Agentforce tools to build representative ad inventory data in an org. Instead of performing manual data loads or writing one-off scripts, admins drive the work conversationally and headlessly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

The agent identifies your goals, analyzes org state, resolves setup blockers, updates ad inventory records, and verifies the calendar. This headless approach makes the setup repeatable, auditable, and easy to vary and extend across media types, products, and date ranges.

## Scenario

Sarah is a Salesforce admin at Gotham Media, a multi-platform media company that sells advertising across digital display, streaming, audio, and print. Sarah has configured the org and ad products, but still need complex scripts to populate realistic ad inventory data. A single invalid lookup value can leave the calendar empty without an obvious cause. The job wasn't repeatable and every demo or test needed a different media type, date range, or availability mix. It was hard to trust and Sarah only discovered problems when she opened the calendar, often right before a demo). It required deep data-model knowledge that lived with a few specialists.

The AI coding agent connected to the org drives the process conversationally over Media Cloud's Model Context Protocol connection. The agent guides Sarah through a deterministic flow and confirms each step:

- Establish intent: Select media types, target products, date ranges, and guardrails through guided scoping choices.
- Analyze the data: Review findings from the agent's scan of your current org state.
- Resolve blockers: Fix product-setup issues, such as join-condition failures, that block the calendar.
- Create records: Automatically generate ad inventory records based on your selections.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note The agent selects the ad availability and capacity values. You can't specify these values manually.
- Verify payoff: Confirm that the calendar populates expected records and that media planners can book specific cells.

Every step generates an auditable record of all captured, resolved, and created data. The result turns a half-day specialist scripting task into an afternoon conversation. Sarah can reset and rebuild inventory for different demos and test cycles without touching a Data Loader. Sarah learns the inventory data model enough to populate it for production use.

- **[Requirements for Building Ad Inventory Data with AI Tools](https://help.salesforce.com/s/articleView?id=ind.media_headless_ad_inventory_requirements.htm&release=264.0.0&type=5)**  
    Before setting up ad inventory data, provision your Media Cloud org with required features and permissions, and configure your ad products. Next, turn on the Headless 360 Model Context Protocol (MCP) Server. Then, connect Claude Code or Agentforce Vibes with the Salesforce Development plugin and Salesforce CLI.
- **[Design Considerations for Building Ad Inventory Data with AI Tools](https://help.salesforce.com/s/articleView?id=ind.media_headless_ad_inventory_design_cons.htm&release=264.0.0&type=5)**  
    Keep these design considerations in mind when you set up advertising inventory data headlessly with AI tools.
- **[Set Up Inventory Data Building with AI Tools](https://help.salesforce.com/s/articleView?id=ind.media_headless_ad_inventory_set_up_with_ai.htm&release=264.0.0&type=5)**  
    Use these steps to set up advertising inventory data with Claude or Agentforce Vibes and the Salesforce CLI.