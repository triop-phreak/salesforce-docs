---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c5f8eb22f17b2d45d012537e4f5649968df803d23190ba3ade69b577ce7cee4
title: Prepare for the Lightning Sync Retirement and Migrate to Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_productivity_ls_retirement.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_ls_retirement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26294b41b89b07d0800b13d379b27437dc8b22a3128425286b15899802e00096
description: Lightning Sync is scheduled to retire on January 28, 2028. Migrate to Einstein Activity Capture to continue syncing contacts and events between Microsoft® or Google applications and Salesforce. Use the Lightning Sync migration tool to complete the process.
products:
  - Cross Cloud
release: "264"
---
# Prepare for the Lightning Sync Retirement and Migrate to Einstein Activity Capture

Lightning Sync is scheduled to retire on January 28, 2028. Migrate to Einstein Activity Capture to continue syncing contacts and events between Microsoft® or Google applications and Salesforce. Use the Lightning Sync migration tool to complete the process.

**Where:** This change applies to all Lightning Sync in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Who:** All Lightning Sync configurations except those without enough licenses for Einstein Activity Capture or another exemption. Orgs with exemptions won’t see the Lightning Sync migration tool in Setup.

**How:** Follow the multi-step process to complete the migration. First, use the Lighting Sync migration tool in Setup to migrate to Einstein Activity Capture. Then, assign users one of the Einstein Activity Capture permission set licenses. Next, confirm that users are in an active Einstein Activity Capture configuration, and add them if necessary. When you’re ready, turn off Lightning Sync.

You can’t migrate to Einstein Activity Capture with Microsoft Exchange Web Services (EWS) as your authentication method. Upgrade from EWS to Microsoft Graph first.

#### See Also

- [_Salesforce Help:_ Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&type=5&language=en_US)
- [_Salesforce Help:_ Move from Lightning Sync to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&type=5&language=en_US)
- [_Salesforce Help:_ Upgrade Lightning Sync from Exchange Web Services to Microsoft Graph](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_ews_to_graph.htm&type=5&language=en_US)