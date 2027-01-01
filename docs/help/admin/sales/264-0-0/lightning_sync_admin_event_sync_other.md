---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c56030e03744641337d7dc810bb22c55166981982d970d8b977e97f5a134efde
title: Sync for Events Restored from the Recycle Bin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_event_sync_other.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_event_sync_other.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0a24e6eb1a182f402892f1d06089677eaf36f8bdd773359d8c970203a89e75f
description: When you’re using Lightning Sync, learn which kinds of events restored from the Recycle Bin start syncing again.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Sync for Events Restored from the Recycle Bin

When you’re using Lightning Sync, learn which kinds of events restored from the Recycle Bin start syncing again.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic, Lightning Experience, and all versions of the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

These restored events start syncing again, after you update them:

- Standalone events, but only if your admin set your Conflict Behavior setting in your sync configuration to Salesforce always wins.
- While you can restore a complete event series from the Lightning Experience Recycle Bin, there could be unexpected behavior when it starts syncing again. Instead, recreate the event series, and it begins to sync when it’s saved.

These restored events don’t start syncing again:

- Standalone events, but only if your admin set your Conflict Behavior setting in your sync configuration to Exchange always wins or Google always wins.
- Standalone events that were once part of an event series (repeating event created in Lightning Experience)
- Recurring events (repeating events created in Salesforce Classic)
- Standalone events that were once part of a recurring event

Rather than restoring them from the Recycle Bin, recreate these types of events instead. After the new events are saved, they start to sync.