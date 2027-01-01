---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3032bb53e6b4c34cc8fc4d25810ee7b7708f7f46f36a77cd6f0bff4bed459e1
title: Design Considerations for Updating a Media Plan and Line Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_media_plan_update_design_cons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_media_plan_update_design_cons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fab8d79d51ae216b7554d9eed3b7541ca839a98e9f7794bb3b196aba823e063d
description: Learn the essential scope guidelines and guardrails for updating a media plan and its line items by using AI tools.
products:
  - Media
release: "264"
---
# Design Considerations for Updating a Media Plan and Line Items

Learn the essential scope guidelines and guardrails for updating a media plan and its line items by using AI tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud - Advanced with Agentforce For Media Add On and Request For Proposal Add On.</td></tr></tbody></table>

Review these design considerations and scope boundaries:

- This workflow doesn't add or delete line items, apply targeting, clone a plan, change plan status, or change a line item's media type. To add line items or targeting, use the create workflow.
- You can update the plan header, one line item, or both in a request. The tool updates line items for the digital media type only, and only one line item per request. If you ask to update several line items, the tool asks which one to start with.
- You can update only these fields:
    - **Media plan:** name, description, budget, start date, and end date.
    - **Line item:** ad requested start date, ad requested end date, description, quantity, and pricing model.
- The tool saves plan header changes immediately. Line item changes are processed in the background, and the tool waits for them to finish. If an update is still running after a few minutes, the tool provides a tracking ID so that you can check later.
- You can't set price fields, such as net unit price or total price, directly. They're recalculated from the quantity and pricing model. When you change the quantity, the line item is priced from the new quantity.
- Line item dates must fall within the plan's saved flight dates. A bundle component's dates must fall within its bundle's dates. When you change plan dates and line item dates together, the tool updates the plan first.
- You can't edit a bundle line itself. You can edit its digital components and standalone line items.
- If your admin has set some media plan statuses as locked, you can't update line items on plans in those statuses. You can still update the plan header.
- If you request a change that this workflow doesn't support, the tool tells you what it's skipping and suggests an alternative. The workflow doesn't add or delete line items, apply targeting, clone plans, change status, or change a line item's media type.
- After it saves, the tool reports what changed and any change that the server skipped, with the reason. Plan header and line item changes are saved separately, so a failed line item change doesn't undo a header change.