---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e85d03b1729eaa1b094c2c85f4075bbff1bd9e92b553fd0eb99003c465d93a9b
title: Read-Only Mode on Media Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_plan_read_only.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_read_only.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81bff24f6ec57b543950c8dbe8ce2681299133dbd68c4f723e15d74c0cb2bd01
description: Protect finalized media plans from accidental or unauthorized changes. Switch the media plan grid and related components to read-only mode based on the quote status.
products:
  - Media
release: "264"
---
# Read-Only Mode on Media Plans

Protect finalized media plans from accidental or unauthorized changes. Switch the media plan grid and related components to read-only mode based on the quote status.

When a quote reaches the In Approval or Closed status, the media planning interface turns off controls that create or update data. Media planners can still open the quote, review its line items, and export data, but they can't alter an approved or closed plan. Your Sales Ops team configures which statuses lock a quote and turn protection on or off without a deployment.

The media plan grid checks the quote's status against your configured list of read-only statuses when the page loads. If the status matches, the grid sets a shared read-only state that keeps the grid, side panel, and spot calendar in sync.

When read-only mode is active, it applies a consistent, protected experience across the media planning interface:

- Media Plan Grid: You can't use Add Products, Check Availability, or Bulk Actions, and the Delete and Clone row actions aren't available.
- Media Plan Side Panel: You can't edit fields, and controls such as save and cancel aren't available.
- Spot Calendar Grid: You can refresh the grid and download the CSV, but can't perform the actions that create or update data.
- Inventory Calendar: You can't select a read-only quote to add a placement to the media plan.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important

The grid checks the read-only state only when the page loads, and it doesn't show a banner when a quote locks. If a quote's status or configuration changes while you have the grid open, refresh the page to see the updated state.

For information on configuring the read-only mode on media plans, see [Advertising Inventory Calendar Setup with Ad Availability View Configuration](https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure.htm&type=5&language=en_US).