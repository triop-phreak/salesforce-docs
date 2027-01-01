---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b580e8b2877d57f752b37e142f223a5c94704cd8f258a279aa04668cfeb7c73d
title: Update Media Plans and Line Items with Headless AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_media_plan_update_with_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_update_with_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01d4ee02b9245302b640e48b138220ed8a670644751d41f92dc63a98ebffdfce
description: Update media plan headers, associated line items, or both by submitting natural language requests to the AI tool. The tool automatically discovers the recipe and validates fields. The tool shows current and new values for confirmation before saving. When saving finishes, it lists applied changes and details any skipped updates with reasons.
products:
  - Media
release: "264"
---
# Update Media Plans and Line Items with Headless AI

Update media plan headers, associated line items, or both by submitting natural language requests to the AI tool. The tool automatically discovers the recipe and validates fields. The tool shows current and new values for confirmation before saving. When saving finishes, it lists applied changes and details any skipped updates with reasons.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud - Advanced with Agentforce For Media Add On and Request For Proposal Add On.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important

This tool updates line items for digital media types only, and only one line item per request.

Before you begin, confirm that a compatible AI agent, such as Claude or Agentforce Vibes, and Salesforce CLI are installed. Then, verify that the agent is connected to your org as a user with the permissions in [Requirements for Updating a Media Plan and Line Items with AI Tools](https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_update_requirements.htm&release=264.0.0&type=5 "Before updating a media plan and line items, provision your Media Cloud org with required features and permissions. Next, turn on the Headless 360 MCP Server. Then, connect a compatible AI agent, such as Claude Code or Agentforce Vibes, with the Salesforce Development plugin and Salesforce CLI.").

1. Update the Media Plan Only:
    1. Request an update to a specific media plan in natural language. For example, request a budget change, a description update, or new flight dates from September 1 to December 31, 2026.
        
        The tool discovers the relevant recipe and required fields, searches for the specified media plan, and updates all requested details when found
    2. Confirm the change by using the before-and-after values shown in the conversation. For example, verify a budget increase from $250,000 to $350,000 alongside date and description updates.
2. Update both the media plan and a line item:
    1. Submit a request to update both the media plan and a line item.
        
        If the request is vague, the tool prompts for clarification, such as asking which media plan and line item to update.
        
        If you’re unsure which line items exist, ask the tool to list them. The tool verifies that the media plan exists and renders all associated line items (for example, six line items, including bundles).
    2. After the tool updates the media plan header, respond to the prompt to edit a line item.
    3. Specify the line item by line number or product name.
        
        If multiple line items share a name, specify by line number. The tool updates the requested value (for example, a quantity changing from 200 to 202) and completes the process. The tool recalculates the line item's net total price.
3. Update line items only:
    1. Specify the media plan and request to update a line item.
        
        The tool discovers the recipe, lists existing line items on the media plan, and prompts for the target line item and updated values.
    2. Enter the new line item values.
        
        For example, enter the quantity: 200, updated start and end dates, and description: 'banner flight.'
        
        The tool accepts the request and makes the updates asynchronously. It checks whether the update is completed.
    3. When the job completes, verify the updated values and any skipped changes in the tool's summary.