---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eaa4ae7d9af8972586d58ad07d37a862536de2121369f7c05298e1c57ee14422
title: Preparing to Sync Events with Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_event_sync_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_event_sync_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0332e0da8ee551737f537de0efadfbe6728aa2082345d5f6bdf6ce0543f86f36
description: If your Salesforce admin configured Einstein Activity Capture to sync events, review our suggestions for making sure it works the way you want.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Preparing to Sync Events with Einstein Activity Capture

If your Salesforce admin configured Einstein Activity Capture to sync events, review our suggestions for making sure it works the way you want.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

Prepare events that you don’t want to sync before your admin turns on your Einstein Activity Capture configuration. You can manage which events sync at any time. To remove synced events from Salesforce, manually delete them.

Here are ways to prevent personal events from syncing from your Google or Microsoft calendar to Salesforce.

- To track personal events, create a separate calendar in your Google or Microsoft calendar application. Einstein Activity Capture is designed to sync only a reps’ default calendar to Salesforce.
- When Salesforce admins define sync settings in Einstein Activity Capture configurations, they choose whether to sync users’ private events. Users can also prevent events from syncing by assigning the private option to events from their calendar applications.
- Add email addresses to your Excluded Addresses list. Events associated with email addresses on the Excluded Addresses list aren’t synced between Salesforce and the connected accounts. Also, if you’re in a configuration that captures emails and events, emails and events associated with those email address aren’t added to the activity timeline of related Salesforce records. Events aren’t added to the Salesforce calendar.

#### See Also

- [Events and Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_guidelines_sync.htm&release=264.0.0&type=5 "Discover how Einstein Activity Capture handles your event data after it’s captured.")