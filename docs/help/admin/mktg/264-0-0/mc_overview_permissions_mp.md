---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bcc3c55092e490d47c5369fb0b039ca1de8c524d6b2e214c6f65cd60d29004a
title: Permissions for MobilePush
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_permissions_mp.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_permissions_mp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3179eb22ece7730ae88c1ffb9d3aa781cdb588d29a5fc6cdce168931ff3a5485
description: Review the permissions that enable MobilePush functionality in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Permissions for MobilePush

Review the permissions that enable MobilePush functionality in Marketing Cloud Engagement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Marketing Cloud was rebranded to Marketing Cloud Engagement. Some features and labels in the apps continue to refer to the old name.

All tasks on this page require the **MobilePush** | **General** | **Access** permission.

| Action | Recommended Role | Permissions |
| --- | --- | --- |
| Create and Send a Push Notification | Marketing Cloud Content Editor/Publisher | **MobilePush** | **Message** | **Create & Edit**, **MobilePush** | **Message** | **Schedule and Send Message** |
| Create a Push Notification Activity in Journey Builder | Marketing Cloud Content Editor/Publisher | **MobilePush** | **Message** | **Create & Edit**, **Journey Builder** | **Automation** | **Create/Edit**, **Journey Builder** | **General** | **Access, View** |
| Create Rich Notifications | Marketing Cloud Content Editor/Publisher | **MobilePush** | **Message** | **Create & Edit** |
| Create an In-App Message | Marketing Cloud Content Editor/Publisher | **MobilePush** | **Message** | **Create & Edit** |
| Create an In-App Activity in Journey Builder | Marketing Cloud Content Editor/Publisher | **Journey Builder** | **Automation** | **Create/Edit** |
| App Inbox Messaging | Marketing Cloud Content Editor/Publisher | **MobilePush** | **Message** | **Create & Edit** |
| Geofence Message | Marketing Cloud Content Editor/Publisher | **MobilePush** | **Message** | **Create & Edit** |
| Use Exclusion Lists and Data Extensions in MobilePush | Marketing Cloud Content Editor/Publisher | **MobilePush** | **Message** | **Create & Edit** |