---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 962ee2b9ee15f855ace2651df439964e04f8b25be1d3e9f4491d5c634e56b3dd
title: Go-Live Checklist Tool
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_gs_go_live_tool.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_gs_go_live_tool.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbe373c8d09b3c4532fc92a1b7a7234e97819db4583f2c740315b12d4137761c
description: The Go-Live Checklist in the Point of Sale CMS provides a clear overview of a merchant's readiness for launch, ensuring a smooth transition to live operations. Users can quickly access and complete specific checklist items, with easy links to help articles for guidance. This tool streamlines the go-live process, helping users efficiently manage
products:
  - Commerce
release: "264"
---
# Go-Live Checklist Tool

The Go-Live Checklist in the Point of Sale CMS provides a clear overview of a merchant's readiness for launch, ensuring a smooth transition to live operations. Users can quickly access and complete specific checklist items, with easy links to help articles for guidance. This tool streamlines the go-live process, helping users efficiently manage

![The CMS shows the go live checklist tool.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_gs_go_live_tool.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note This tool helps users understand the approximate status/overview of the merchant's go-live readiness. This tool is not designed to provide a detailed status of the merchant's go-live readiness as of now, although there will be ongoing changes to improve the experience with the tool.

## Accessing the Tool

Any user who has at least "SETTINGS" permission or higher access rights would be able to access this tool. For more information about roles/permissions refer to [CMS User Management](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_user_management.htm&release=264.0.0&type=5 "Customize users in CMS to control access to reports, configurations, and other features within a company.").

To access the tool in CMS, open **Go Live Checklist** from the sidebar menu. The tool will be readily available to analyze the status of the merchant's go-live readiness.

## Understanding the Tool

There are many tasks and checklist items that are required before the merchant goes live. This tool divides all the checklist items into a few main sections. After all the checklist items are done, the main section of those checklists gets updated as completed.

## Supported Status

There are three different statuses for each section and for each checklist item under those sections.

- In Progress
- Not Yet Started
- Completed

## Understanding the Sections in This Tool

Go Live Completeness: This section summarizes the overall status of the entire checklist for merchant readiness.

- UX and Settings: Contains checklist items related to settings, look, and feel of the store app.
- Data Feed: Contains checklist items related to the data feed for the current store.
- Store Policy: Checklist to set various configurations for store setup.
- Tax: Tax configuration for the store.
- Integrations: Checklist for various third-party and in-house integrations.
- Promotions: Promotion-related integration for store.

## Known Issues & Restrictions

Resetting order IDs in the Order Number Range Configuration (**Advanced** | **Order Number Range Config** from the CMS sidebar menu) before going live may lead to errors caused by duplicate order IDs. You will receive a confirmation prompt if you choose to ignore the warning and proceed.![The confirmation prompt for resetting order IDs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_gs_go_live_tool_warning.png)