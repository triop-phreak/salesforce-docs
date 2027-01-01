---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa0c16c392f0a04a646baaeb71dc0c92978f8d2200df5f57bd74e495c0c7f5a4
title: Prepare for the Lightning Sync Retirement and Migrate to Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sales_productivity_ls_retirement.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_ls_retirement.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b40c3042551b9c78f0cc157d444ff47b2c70e8a776162604857e0f247a4734e3
description: Lightning Sync is scheduled to retire in 2027. Migrate to Einstein Activity Capture to continue syncing contacts and events between Microsoft® or Google applications and Salesforce. Use the Lightning Sync migration tool to complete the process.
products:
  - Cross Cloud
release: "262"
---
# Prepare for the Lightning Sync Retirement and Migrate to Einstein Activity Capture

Lightning Sync is scheduled to retire in 2027. Migrate to Einstein Activity Capture to continue syncing contacts and events between Microsoft® or Google applications and Salesforce. Use the Lightning Sync migration tool to complete the process.

**Where:** This change applies to all Lightning Sync in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Who:** All Lightning Sync configurations except those without enough licenses for Einstein Activity Capture or another exemption. Orgs with exemptions won’t see the Lightning Sync migration tool in Setup.

**How:** Follow the multi-step process to complete the migration. First, use the Lighting Sync migration tool in Setup to migrate to Einstein Activity Capture. Then, assign users one of the Einstein Activity Capture permission set licenses. Next, confirm that users are in an active Einstein Activity Capture configuration, and add them if necessary. When you’re ready, turn off Lightning Sync.

#### See Also

- [_Salesforce Help:_ Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&type=5&language=en_US)
- [_Salesforce Help:_ Move from Lightning Sync to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&type=5&language=en_US)