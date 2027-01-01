---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ab273f345eac914b43c2a1a80724fad648c6c63b451bafe3d391e3a2432c1c9
title: Update a Media Plan and Line Items with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_media_plan_update_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_update_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95534aa13877f4175bb3aec25dac77f286b8846866d777333492bc6723ed7801
description: Update the name, description, budget, and dates on an existing media plan by using headless functionality, without manually opening each record. Media planners can also update line item details, including ad requested start date, ad requested end date, description, quantity, and pricing model. Media planners describe the requested changes in natural language. The AI tool then discovers the right setup recipe, finds the media plan, and applies the edits. The tool also shows before-and-after values so planners can confirm the result.
products:
  - Media
release: "264"
---
# Update a Media Plan and Line Items with AI Tools

Update the name, description, budget, and dates on an existing media plan by using headless functionality, without manually opening each record. Media planners can also update line item details, including ad requested start date, ad requested end date, description, quantity, and pricing model. Media planners describe the requested changes in natural language. The AI tool then discovers the right setup recipe, finds the media plan, and applies the edits. The tool also shows before-and-after values so planners can confirm the result.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud - Advanced with Agentforce For Media Add On and Request For Proposal Add On.</td></tr></tbody></table>

## Scenario

Sarah is a media planner at Gotham Media. Sarah previously built a media plan for her client, Acme Sportswear, with a $250,000 budget. Acme has now increased its investment and wants the campaign to run longer.

Instead of editing records one by one, Sarah asks the AI tool to update the plan in plain language. For example, "Update the Acme Sportswear media plan: change the budget to $350,000 and extend the end date by one month." The tool enters a discover phase to identify the right recipe, locates the Acme Sportswear plan, and applies the new budget and end date.

The media plan reflects the $350,000 budget and the extended flight dates. The tool shows the before-and-after values so Sarah can confirm that the changes landed correctly before she shares the plan with Acme. Sarah completes the update in a single guided conversation instead of a round of manual edits, saving considerable time and effort. Sarah spends less time on manual record-keeping and focuses on advising her client, keeping the plan accurate and up to date.

- **[Requirements for Updating a Media Plan and Line Items with AI Tools](https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_update_requirements.htm&release=264.0.0&type=5)**  
    Before updating a media plan and line items, provision your Media Cloud org with required features and permissions. Next, turn on the Headless 360 MCP Server. Then, connect a compatible AI agent, such as Claude Code or Agentforce Vibes, with the Salesforce Development plugin and Salesforce CLI.
- **[Design Considerations for Updating a Media Plan and Line Items](https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_update_design_cons.htm&release=264.0.0&type=5)**  
    Learn the essential scope guidelines and guardrails for updating a media plan and its line items by using AI tools.
- **[Update Media Plans and Line Items with Headless AI](https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_update_with_ai.htm&release=264.0.0&type=5)**  
    Update media plan headers, associated line items, or both by submitting natural language requests to the AI tool. The tool automatically discovers the recipe and validates fields. The tool shows current and new values for confirmation before saving. When saving finishes, it lists applied changes and details any skipped updates with reasons.