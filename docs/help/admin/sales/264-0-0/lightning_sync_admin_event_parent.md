---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cafbf836a5ade363ddbee0cbfb97ad8fffb99b7b0dd04693453107386c2d161
title: How Your Events Sync with Lightning Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_event_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4666f9d5e3f6df45a419cb6023577ccb3c26202e83d0ff011653ebc5be6edf6
description: Learn how Lightning Sync handles your events when you’re set up to use Lightning Sync.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# How Your Events Sync with Lightning Sync

Learn how Lightning Sync handles your events when you’re set up to use Lightning Sync.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

Starting in Winter ‘21, [Lightning Sync isn’t available](https://help.salesforce.com/apex/HTViewSolution?urlname=Lightning-Sync-End-of-Sale&language=en_US) to new Salesforce customers. Use Einstein Activity Capture to sync events, contacts, and emails between your connected account and Salesforce.

If you have Lightning Sync, use the [migration tool](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&type=5&language=en_US) to move to [Einstein Activity Capture](https://help.salesforce.com/articleView?id=einstein_sales_aac.htm&language=en_US) before Lightning Sync retires on January 28, 2028. Before you migrate, review [Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&language=en_US) to understand what to expect when you migrate.

If your org is exempt from migration because of a licensing issue or if your org doesn’t support Einstein Activity Capture, you won’t see the migration tool in Lightning Sync.

- **[Event Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_overview.htm&release=264.0.0&type=5)**  
    If you’re set up for Lightning Sync, learn how we match your Microsoft or Google events with relevant Salesforce events, leads, and contacts. You can also learn what we do when we can’t resolve a match, which events we sync, and how often.
- **[Events Automatically Related to Contacts or Leads](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_auto_relate.htm&release=264.0.0&type=5)**  
    Lightning Sync can automatically relate Microsoft or Google events to relevant contacts or leads in Salesforce. Learn how that feature works, and how it interacts with other Salesforce options.
- **[Event Series Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_series_sync.htm&release=264.0.0&type=5)**  
    If you use Lightning Sync, your Salesforce admin can set up your event series to sync between Microsoft calendars and Lightning Experience or the Salesforce mobile app. Admins set up event series sync from your sync configuration in Setup.
- **[Event Attendee Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_attendee_sync.htm&release=264.0.0&type=5)**  
    If you sync events with Lightning Sync, invited contacts, leads, and other Salesforce users sync to Microsoft® Exchange or Google calendars. Events sync for the organizer and attendees according to the sync direction that Salesforce admins have set for the organizer.
- **[Event Delete](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_event_delete.htm&release=264.0.0&type=5)**  
    You can set up sales reps to delete events—from both their calendar and Salesforce—in one action.
- **[Private Event Sync](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_sync_private.htm&release=264.0.0&type=5)**  
    When you select the Sync private events setting in your sales reps’ Lightning Sync configurations, events that reps mark as private can sync between Salesforce and your Microsoft or Google calendar. When a private event syncs, it’s marked as private in both calendar applications. However, some situations aren’t supported for private events, such as attendee sync and automatically relating contacts or leads, that.
- **[Event Field Sync in Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_field_map.htm&release=264.0.0&type=5)**  
    When you use Lightning Sync to sync events, fields from your Salesforce events are mapped to the same or similar fields in your external calendar. Learn which fields sync and how fields are mapped between applications by default. Plus, see which Microsoft® Exchange field mappings Salesforce admins can customize.
- **[Sync for Events Restored from the Recycle Bin](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_sync_other.htm&release=264.0.0&type=5)**  
    When you’re using Lightning Sync, learn which kinds of events restored from the Recycle Bin start syncing again.