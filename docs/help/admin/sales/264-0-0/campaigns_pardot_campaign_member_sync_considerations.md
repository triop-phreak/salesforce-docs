---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b7065a29ea9085983274fa7c668dca5e14b72bc7e0e9301e99d626e65617b99
title: Considerations for Member Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_pardot_campaign_member_sync_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_pardot_campaign_member_sync_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33fde44241e73dba67cea9afa1a12407013c5124c277b559b9b53826daec7667
description: When using Member Sync, keep these considerations in mind.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Member Sync

When using Member Sync, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with any Account Engagement Edition</td></tr></tbody></table>

## How It Works

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_warning.png)

Warning After you turn on Campaign Member Sync, we recommend that you keep it enabled at all times. The configuration affects other processes and can cause data discrepancies if it’s disabled later. If Campaign Member Sync is disabled for more than 48 hours and re-enabled, complete a full sync to make sure all pending Campaign members are synced.

Campaign Member Sync shows your prospects in Salesforce as campaign members. The sync works only from Account Engagement to Salesforce, so campaign member changes aren’t reflected in associated Account Engagement campaigns.

Before you can use member sync, Connected Campaigns must be enabled. To sync a prospect, assign it to an Account Engagement user and associate it with an Account Engagement campaign.

To indicate that a first touch came from an Account Engagement campaign, synced campaign members show a status of Connected. If a campaign member is missing or doesn’t show a Connected status, verify that the prerequisites for syncing have been met.

- The connector user or integration user has Edit permission on Campaigns.
- Marketing User is selected on its Salesforce user record.

To add campaign members after the first touch, create a completion action. For more recent marketing engagement activity, view the prospect record.

## Other Considerations

- If the prospect shares an email address with another Salesforce contact, the record is synced as a contact. Otherwise, the prospect syncs as a lead.
- When you enable Campaign Member Sync, prospects sync retroactively for campaigns that are already connected.
- Campaign Member Sync doesn’t archive or delete lead or contact records from Salesforce. Remove associated records from Salesforce manually.
- The campaign member created date in Salesforce refers to when the prospect was synced, not the creation date in Account Engagement.
- Campaign Member Sync works alongside other prospect syncing jobs.
- Expect slower sync times when a connected campaign has more than 10,000 prospects.