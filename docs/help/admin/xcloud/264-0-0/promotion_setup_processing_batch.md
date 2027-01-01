---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ca02824643f7fbe2522e2d7b9378d917377cc1f1a865565329192030450a687
title: Process Transaction Journals in Batches by Using Flow Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/promotion_setup_processing_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62c5f30c88cf579de82770b19cd8fffefe95e0387417a3f46966cfe9a068ab38
description: Use the Run Program Process for Transaction Journal action in Flows to process transaction journals in batches. This action only processes the transaction journals whose status is Pending.
products:
  - Loyalty Management
release: "264"
---
# Process Transaction Journals in Batches by Using Flow Action

Use the Run Program Process for Transaction Journal action in Flows to process transaction journals in batches. This action only processes the transaction journals whose status is Pending.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

In the action, ensure that you provide the IDs of one or more pending transaction journals. Also ensure that you populate the Journal Type field for transaction journals. If program processes in your org also filter transaction journals based on journal subtype, ensure that you populate the Journal Subtype field.

Depending on the journal type and subtype of each transaction journal, the action triggers active loyalty program processes. The loyalty program process whose journal type and journal subtype match that of the transaction journal is triggered. After the transaction journal is processed, its status changes to Processed.

The points balances of members that are associated with the transaction journals are updated as soon as points are either credited to or debited from the member. You don't have to turn on the settings to update points balances in real time.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)

Tip If you process a high volume of transaction journals in batches, use Batch Management jobs to ensure that transaction journals are processed by the flow in manageable chunks.

#### See Also

- [_Loyalty Management Developer Guide_: Run Program Process for Transaction Journal](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/loyalty_actions_run_program_process_for_transaction_journal.htm)