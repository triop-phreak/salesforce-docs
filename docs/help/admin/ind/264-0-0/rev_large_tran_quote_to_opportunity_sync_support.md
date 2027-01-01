---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ebbf8fbfcdbcd9dcb95449ad10a9115afe20875f7608c872c6d71559d217612
title: Quote to Opportunity Sync Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_quote_to_opportunity_sync_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_quote_to_opportunity_sync_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13a80f56baf7273e7f2e92737b234bf3ddc217dddc9052bab77bbd95cbee7aec
description: Sync quotes with up to 15,000 line items to opportunities asynchronously to maintain performance. Background processing keeps sales reps working without interruption.
products:
  - Revenue Cloud
release: "264"
---
# Quote to Opportunity Sync Support

Sync quotes with up to 15,000 line items to opportunities asynchronously to maintain performance. Background processing keeps sales reps working without interruption.

With background opportunity sync, any large or standard quote saves immediately, and the sync runs separately, with a bell notification and toast when it's done. Use the standard synchronous sync for standard quotes when there’s no performance impact, ensuring immediate alignment between quote and opportunity lines.

For larger quotes, use the Sync Quote to Opportunity invocable action. It reduces quote-save overhead and gives administrators flexibility to trigger sync at key milestones, schedule overnight batches, or invoke it through custom Apex.

Before you set up background opportunity sync, note the following:

- An in-progress opportunity sync temporarily locks the opportunity record due to the opportunity-quote relationship. If a rep tries to save the quote before the sync completes, the quote attempts to acquire the lock on the opportunity and fails, they're prompted to try again after the toast or bell notification appears. For best results, sync opportunities when reps aren't actively working on quotes, especially for larger quotes where sync may take additional time. Approvals and automation that run during a sync can use outdated opportunity data. Wait for sync to complete when an approval depends on synced data.
- The **Initiate Sync** button sets a syncing flag on the quote and syncs the current quote lines to the opportunity. It indicates intended sync state, not active synchronization. The continued syncing happens in the background when the quote-to-opportunity sync invocable action is invoked. Flow is one way to invoke this action; it can also be triggered manually or through Apex invocation.
- The Sync Quote to Opportunity invocable action sets the syncing flag on the quote to true if it isn’t already enabled.

- **[Set Up Background Opportunity Sync](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_set_up_background_opportunity_sync.htm&release=264.0.0&type=5)**  
    Turn on asynchronous quote-to-opportunity sync, create the sync flow, and add the Initiate Sync button so reps can sync quotes with up to 15,000 lines without waiting.
- **[Add the Initiate Sync Button](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_add_the_initiate_sync_button.htm&release=264.0.0&type=5)**  
    Add a button that lets reps flag a quote as ready to sync.
- **[Choose a Flow Trigger](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_choose_a_flow_trigger.htm&release=264.0.0&type=5)**  
    The Sync Quote to Opportunity Flow controls how often sync runs. Pick a trigger that keeps opportunity data current without adding sync overhead to every quote save.