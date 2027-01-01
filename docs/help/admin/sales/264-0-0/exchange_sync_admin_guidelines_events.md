---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe5fcf6cd80b15fa02e2324d63b9c007693c3958ed154a85a19bba2424607ce4
title: Guidelines for Syncing Events from Your Calendar Application to Salesforce Only
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/exchange_sync_admin_guidelines_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_guidelines_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69f5590d331d5a8044741f9d06344d3a1ef224d4f5953705df212f9a63e8498f
description: Before Salesforce admins roll out Lightning Sync, admins can address these guidelines to avoid overwriting event data during certain sync scenarios.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Guidelines for Syncing Events from Your Calendar Application to Salesforce Only

Before Salesforce admins roll out Lightning Sync, admins can address these guidelines to avoid overwriting event data during certain sync scenarios.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

If sales reps fall into one of the scenarios outlined in [Considerations for Syncing Events from Your Calendar Application to Salesforce Only](https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_considerations_events.htm&release=264.0.0&type=5 "Before Salesforce admins set up Lightning Sync, they can familiarize themselves with these considerations for syncing events from Google or Microsoft® to Salesforce only. That way, their rollout generates no surprises."), admins can follow these guidelines to set up reps for Lightning Sync.

- In Lightning Sync configurations, don’t change the default setting, TODAY, for the event sync filter. That way, edits that reps made to past events in Salesforce are excluded from the initial sync.
- We recommend that admins tell reps to edit event fields that sync (like date, time, subject, or description) in their calendars, and not in Salesforce. That way, Lightning Sync doesn’t overwrite those edits in Salesforce. (Reps can continue to use Salesforce features that don’t involve editing their Salesforce event fields, however, like relating events to Salesforce records.)