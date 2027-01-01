---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: affd41422b8dae714869a98889735b2f38af5a5afdb64e6d24dd45ae5a986e22
title: Considerations for Syncing Events from Your Calendar Application to Salesforce Only
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/exchange_sync_admin_considerations_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_considerations_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c880612e55b1086f4d68a9c9a873c7df8f08cb675ae553856bc65a515b296b12
description: Before Salesforce admins set up Lightning Sync, they can familiarize themselves with these considerations for syncing events from Google or Microsoft® to Salesforce only. That way, their rollout generates no surprises.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Syncing Events from Your Calendar Application to Salesforce Only

Before Salesforce admins set up Lightning Sync, they can familiarize themselves with these considerations for syncing events from Google or Microsoft® to Salesforce only. That way, their rollout generates no surprises.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

Admins decide whether Lightning Sync users sync events, and in which direction, by defining sync settings from Lightning Sync configurations in Setup.

When syncing from Microsoft or Google calendars to Salesforce only, there’s potential for Lightning Sync to overwrite event data. To prevent such an occurrence, admins can be considerate about how they roll out Lightning Sync.

Admins can consider whether reps meet one or more of these scenarios.

- Reps are migrating reps from Salesforce for Outlook
- Reps routinely edit their events records in Salesforce
- Reps already have access to the Outlook integration or the Gmail integration

For example, say that a rep maintains meeting notes in Salesforce event records. But the matching event in that rep’s calendar doesn’t include those notes. If reps are set up to sync from Microsoft or Google to Salesforce, Lightning Sync overwrites the event in Salesforce with the one from the calendar.

Admins can prevent reps’ events from being overwritten by following our guidelines for syncing events from Microsoft or Google to Salesforce only.

- **[Guidelines for Syncing Events from Your Calendar Application to Salesforce Only](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_guidelines_events.htm&release=264.0.0&type=5)**  
    Before Salesforce admins roll out Lightning Sync, admins can address these guidelines to avoid overwriting event data during certain sync scenarios.