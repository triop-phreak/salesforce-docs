---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 854f7697ae03328460b2fdc16c9f65a3fec82f09a94b10588edf40ebc2a6688b
title: Manage Your Syncing Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_user_event_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_user_event_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf9579624fefe67c40be027d911b6f7315d4a6a509c84a12c28ab578e403f12e
description: If you’re a Lightning Sync user, see how you can decide which events sync between your Microsoft or Google applications and Salesforce.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Manage Your Syncing Events

If you’re a Lightning Sync user, see how you can decide which events sync between your Microsoft or Google applications and Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

Starting in Winter ‘21, [Lightning Sync isn’t available](https://help.salesforce.com/apex/HTViewSolution?urlname=Lightning-Sync-End-of-Sale&language=en_US) to new Salesforce customers. Use Einstein Activity Capture to sync events, contacts, and emails between your connected account and Salesforce.

If you have Lightning Sync, use the [migration tool](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&type=5&language=en_US) to move to [Einstein Activity Capture](https://help.salesforce.com/articleView?id=einstein_sales_aac.htm&language=en_US) before Lightning Sync retires on January 28, 2028. Before you migrate, review [Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&language=en_US) to understand what to expect when you migrate.

If your org is exempt from migration because of a licensing issue or if your org doesn’t support Einstein Activity Capture, you won’t see the migration tool in Lightning Sync.

- **[Get Ready to Sync Events with Lightning Sync for Microsoft® Exchange](https://help.salesforce.com/s/articleView?id=sales.productivity_sync_exchange_user_get_ready_events.htm&release=264.0.0&type=5)**  
    You can choose which events sync from your Microsoft® calendar application to Salesforce.
- **[Get Ready to Sync Events with Lightning Sync for Google](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_user_google_get_ready_events.htm&release=264.0.0&type=5)**  
    Choose which events sync from Google Calendar™ to Salesforce when your Salesforce admin sets you up to use Lightning Sync for Google.
- **[Use the Outlook or Gmail Integration to Select Which Events Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_select.htm&release=264.0.0&type=5)**  
    Sales reps can select Outlook calendar or Google Calendar events that they want to sync with Salesforce. After Salesforce admins set up the feature, reps can select which Outlook or Google events sync by logging them to Salesforce using the Outlook or Gmail integration. Event updates sync depending on a user’s sync direction and where they make the update.