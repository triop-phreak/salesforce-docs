---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e939b19b76ec19af58bcfb7539be6ed8211315cabfb464d74e2cd3289a7bd54a
title: How Your Contacts Sync with Lightning Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_sync_contact_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_sync_contact_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5575be3c16388e2de76fc691c766c8b2ee0992c63ee316b39f8a40e61e5b4a3f
description: Learn how Lightning Sync handles your contacts or person accounts when you’re set up to use Lightning Sync.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# How Your Contacts Sync with Lightning Sync

Learn how Lightning Sync handles your contacts or person accounts when you’re set up to use Lightning Sync.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

Starting in Winter ‘21, [Lightning Sync isn’t available](https://help.salesforce.com/apex/HTViewSolution?urlname=Lightning-Sync-End-of-Sale&language=en_US) to new Salesforce customers. Use Einstein Activity Capture to sync events, contacts, and emails between your connected account and Salesforce.

If you have Lightning Sync, use the [migration tool](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&type=5&language=en_US) to move to [Einstein Activity Capture](https://help.salesforce.com/articleView?id=einstein_sales_aac.htm&language=en_US) before Lightning Sync retires on January 28, 2028. Before you migrate, review [Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&language=en_US) to understand what to expect when you migrate.

If your org is exempt from migration because of a licensing issue or if your org doesn’t support Einstein Activity Capture, you won’t see the migration tool in Lightning Sync.

- **[Contact Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_sync_contact_overview.htm&release=264.0.0&type=5)**  
    If you’re set up for Lightning Sync, learn about how we match your Microsoft or Google contacts with Salesforce contacts and accounts. Also, learn what we do when we can’t resolve a match, and how often items sync between applications.
- **[Person Account Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_sync_pa.htm&release=264.0.0&type=5)**  
    Learn how and when Lightning Sync syncs person account details between Google Contacts or Microsoft® contacts and Salesforce.
- **[Contact Field Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_sync_contact_field_map.htm&release=264.0.0&type=5)**  
    When you use Lightning Sync to sync contacts, fields from your Salesforce contacts are mapped to the same or similar fields in your external contacts list. Learn which fields sync and how fields are mapped between applications by default. Plus, see which Microsoft® Exchange field mappings Salesforce admins can customize.
- **[Sync for Contacts Restored from the Recycle Bin](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_sync_contact_other.htm&release=264.0.0&type=5)**  
    When you use Lightning Sync, contacts that are restored from the Recycle Bin automatically start syncing approximately 24 hours after restoration.
- **[Contact Sync Filters](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_sync_contact_filters.htm&release=264.0.0&type=5)**  
    Lightning Sync contact sync filters let Salesforce admins limit which Salesforce contacts sync to users’ Microsoft or Google applications. Learn about how sync filters work differently, depending on how they’re set.