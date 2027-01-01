---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65bc671adcc9775135a12454a4b035ceca1fb3697809c1977f1ea362d12eba20
title: Activities That Trigger a Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_activities_that_trigger_a_sync_from_pardot_to_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_activities_that_trigger_a_sync_from_pardot_to_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d41670c97c3ed908e64347f014c70263af860c32bfba32f4c5fc227811535bc8
description: Some prospect, user, and system activities trigger prospects to sync from Account Engagement to Salesforce.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Activities That Trigger a Sync

Some prospect, user, and system activities trigger prospects to sync from Account Engagement to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

These prospect activities cause prospect records to queue for syncing:

- Form submission
- Form handler submission
- Landing page submission
- Unsubscribe

These user actions cause prospect records to queue for syncing:

- Prospect import
- Prospect field changes (including opting out prospects via import or manually)
- Account Engagement campaign changes
- Changes to assigned user
- Manually syncing from the prospect record
- Saving a custom prospect field
- Using the Sync All Prospects option (for business units with fewer than 500,000 prospects)

These system actions cause prospect records to queue for syncing:

- [Campaign Member Sync](https://help.salesforce.com/s/articleView?id=sales.campaigns_pardot_campaign_member_sync_members.htm&language=en_US)
- Record changes that occur because of an automation rule or completion action
- Add to Salesforce campaign via automation rule, segmentation rule, completion action, or Engagement Program action
- Salesforce campaign status update via automation rule, segmentation rule, completion action, or Engagement Program action