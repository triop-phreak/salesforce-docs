---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bfc095d78442017aad96f22c6f926b311ab81b0b49c0e0fc51e5c6f31aa19f0
title: Event Delete
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/exchange_sync_admin_event_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_event_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06ffdce98630d1bbd3e4a0496d527ae5b85cb02ee1efbb76eb16d104fa98686c
description: You can set up sales reps to delete events—from both their calendar and Salesforce—in one action.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Event Delete

You can set up sales reps to delete events—from both their calendar and Salesforce—in one action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

If admins select the option Delete synced events on your sync configuration, when you delete a syncing event, its counterpart is removed from the other application. Moving an event from your primary calendar to a secondary calendar also removes the event’s counterpart from the other application.

Deleting synced events works according to your sync direction.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_example.png)

Example If you sync events from Microsoft to Salesforce only, when you delete an event from your Microsoft calendar, the event’s counterpart is removed from Salesforce. However, because of your sync direction, the opposite isn’t true: If you delete the event from Salesforce, the event’s counterpart remains in your Microsoft calendar.

#### See Also

- [Define Lightning Sync for Microsoft® Exchange Settings for Reps](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_configurations.htm&release=264.0.0&type=5 "After reps prepare their Exchange events to sync with Salesforce, admins can define sync settings for groups of reps in Lightning Sync configurations. This step kicks off the sync process, and determines how reps contacts and events sync between applications.")