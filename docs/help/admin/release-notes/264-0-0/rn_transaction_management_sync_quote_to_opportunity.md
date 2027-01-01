---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 379d9531deea64b407ad0e1526b628a8a06fcdba84223f43ec917cfb9466b50b
title: Sync Quote to Opportunity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_transaction_management_sync_quote_to_opportunity.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_sync_quote_to_opportunity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cfe39148aaea416f17056e7553d7185c7869b126343e3ab830e4f646faab26f
description: Sync a quote's line items to its associated opportunity's line items when reps add, update, or delete items on the quote. This runs the sync in the background and returns a tracking ID so you can monitor its progress, and returns an error if the quote isn't associated with an opportunity. The capability to sync quote and opportunity line items helps keep opportunity records accurate as quotes change and reduces the manual effort required by sales reps to update opportunity line items themselves.
products:
  - Cross Cloud
release: "264"
---
# Sync Quote to Opportunity

Sync a quote's line items to its associated opportunity's line items when reps add, update, or delete items on the quote. This runs the sync in the background and returns a tracking ID so you can monitor its progress, and returns an error if the quote isn't associated with an opportunity. The capability to sync quote and opportunity line items helps keep opportunity records accurate as quotes change and reduces the manual effort required by sales reps to update opportunity line items themselves.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** To sync a quote's line items to its opportunity, use the Sync Quote to Opportunity action. From Setup, in the Quick Find box, find and select Revenue Settings. Turn on Asynchronous Opportunity Sync. Then create a flow that triggers when you want the sync to run, checking the quote's IsSyncing field before invoking the Sync Quote to Opportunity action, which can also be triggered manually or via Apex.

#### See Also

- [_Salesforce Help_: Set Up Background Opportunity Sync](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_set_up_background_opportunity_sync.htm&language=en_US)