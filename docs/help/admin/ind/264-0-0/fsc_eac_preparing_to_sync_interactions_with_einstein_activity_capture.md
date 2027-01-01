---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f7b280e1800ede7502e1bb008ca699dddf54feb3a7917d0872b809450941fbc
title: Preparing to Sync Interactions with Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_eac_preparing_to_sync_interactions_with_einstein_activity_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_eac_preparing_to_sync_interactions_with_einstein_activity_capture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1380eee7deccd111c7ad226a0ccf751bb14e0c7ec9298bf1267495aa68a24b82
description: If your Salesforce admin configured Einstein Activity Capture to sync interactions to Salesforce, make sure that it works the way you want.
products:
  - Financial Services
release: "264"
---
# Preparing to Sync Interactions with Einstein Activity Capture

If your Salesforce admin configured Einstein Activity Capture to sync interactions to Salesforce, make sure that it works the way you want.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud and Einstein Activity Capture are enabled.</td></tr></tbody></table>

Prepare events that you don’t want to sync as interactions before your admin turns on your Einstein Activity Capture configuration. You can manage which events sync at any time. To remove synced interactions from Salesforce, manually delete them.

To prevent personal events from syncing from your Google or Microsoft calendar to Salesforce as interaction and interaction attendee records, create a separate calendar. Einstein Activity Capture syncs only your default calendar to Salesforce.

When Salesforce admins define sync settings in Einstein Activity Capture configurations, they choose whether to sync users’ private interactions. Users can also prevent interactions from syncing by assigning the private option to events from their calendar applications.

![Select the Setting to Sync Private Interactions to Salesforce](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/interaction_summary/sync_private_interactions_eac_for_fsc.png)