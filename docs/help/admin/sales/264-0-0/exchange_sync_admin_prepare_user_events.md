---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8968119a8c4e18f49a5cfa2d491596d4421267011c36599f33d6a5edb098cf2a
title: Tell Reps How to Prevent Certain Microsoft® Outlook Calendar Events from Syncing to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/exchange_sync_admin_prepare_user_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_prepare_user_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f9a5eaf56be01dafb9ae5069fe5c6d495878fcb68ec7e46ba974cbd464e47cc
description: Salesforce admins should tell reps how to manage which of their Outlook calendar events sync with Salesforce. We recommend that reps prepare events that they don’t want to sync before admins kick off the sync process. However, reps can manage which events sync at any time.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Tell Reps How to Prevent Certain Microsoft® Outlook Calendar Events from Syncing to Salesforce

Salesforce admins should tell reps how to manage which of their Outlook calendar events sync with Salesforce. We recommend that reps prepare events that they don’t want to sync before admins kick off the sync process. However, reps can manage which events sync at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

Reps can prevent some of their calendar events —like personal events—from syncing to Salesforce.

Later in the setup process, admins have to define reps’ sync settings in Lightning Sync configurations. If admins define sync settings for events, all events from a rep’s default calendar sync to Salesforce—unless admins tell reps to manage those events now.

Reps can prevent personal events from syncing from their calendars to Salesforce in different ways.

- Reps can create a separate calendar in their calendar application to track personal events. (Lightning Sync is designed to sync only a reps’ default calendar to Salesforce.)
- When admins define sync settings in Lightning Sync configurations, admins choose whether to sync reps’ private events. If admins opt not to sync private events, reps can prevent events from syncing by assigning the private option to events from their calendar applications.

If reps don’t manage their personal events before syncing begins, reps can still remove those events from Salesforce by deleting personal events Salesforce manually.