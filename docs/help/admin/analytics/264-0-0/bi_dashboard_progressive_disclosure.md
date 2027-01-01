---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e47117943e74110e34183fe0d5c33bb5566978703710759d6c90fa8b3e96a61
title: Reduce Clutter with Progressive Disclosure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_progressive_disclosure.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_progressive_disclosure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 889fd840aeb9104243c77959629849d8f6de1849e3b8508a8beb62fde600e91c
description: Progressive disclosure shows users the essentials first and reveals detail only when they ask for it.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Reduce Clutter with Progressive Disclosure

Progressive disclosure shows users the essentials first and reveals detail only when they ask for it.

Use progressive disclosure to keep a dashboard clean while still giving users access to depth.

## Techniques

- **Drill in.** Let users click a chart element to open a more detailed view of the selected data.
- **Selection-driven navigation.** Use a selection in one widget to filter or reveal related widgets, so detail appears in context.
- **Expand and collapse.** Hide secondary content in a container or page that users open when needed, instead of showing everything at once.
- **Tooltips and detail-on-hover.** Move supporting values and definitions into tooltips so the main view stays uncluttered.
- **Inspector and detail panels.** Reserve a panel for full record or row detail that opens on demand.

## When to use it

- A dashboard feels crowded, but users still need the underlying detail.
- Different users need different depth from the same dashboard.
- You would otherwise add a long caption or a dense table to the main view.

#### See Also

- [Create Interactions with Clicks](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_create_interactions_bindings.htm&release=264.0.0&type=5 "Interactions, previously called bindings, are the most powerful way to specify relationships between different queries on your dashboard. Creating the right syntax for an interaction can be complex. With the Advanced Interaction Editor, create, edit, and preview your interactions with clicks.")