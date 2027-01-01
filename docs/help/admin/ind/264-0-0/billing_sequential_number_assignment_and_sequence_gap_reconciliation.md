---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e78b7a5abb42a846a5852c91e07ceca2820787161fcd2ff7c997ba44da441e93
title: Sequential Invoice and Credit Memo Number Assignment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_sequential_number_assignment_and_sequence_gap_reconciliation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_sequential_number_assignment_and_sequence_gap_reconciliation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07acb6c60ff00fc2d0a974dde500999193bb986fef52ee74dcab37c03a6cdb1f
description: When you post an invoice or a credit memo record, the system evaluates all active sequence policies. If the target object matches the selection conditions of a unique sequence policy, the system assigns the next available sequential number based on that sequence policy to the target object record.
products:
  - Revenue Cloud
release: "264"
---
# Sequential Invoice and Credit Memo Number Assignment

When you post an invoice or a credit memo record, the system evaluates all active sequence policies. If the target object matches the selection conditions of a unique sequence policy, the system assigns the next available sequential number based on that sequence policy to the target object record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

## Invoice and Credit Memo Number Assignment

Invoice and credit memo numbers are assigned based on how you create or post invoices and credit memos, or ingest invoices. These scenarios show when and how the invoice and credit memo numbers are applied.

- Setup: If you turn on [Mandate Sequence Policy for Posted Invoices](https://help.salesforce.com/s/articleView?id=ind.billing_setup_sequential_numbering_features.htm&type=5&language=en_US), every invoice record must have an invoice number before you post. If an invoice number isn't assigned, the invoice moves to Error or Posting In Progress status. A Revenue Transaction Error Logs (RTEL) is logged for the Invoice record with the sequencing error details.
- Setup: If you turn on [Mandate Sequence Policy for Posted Credit Memos](https://help.salesforce.com/s/articleView?id=ind.billing_setup_sequential_numbering_features.htm&type=5&language=en_US), every credit memo record must have a credit memo number before you post. If a credit memo number isn't assigned, the credit memo moves to Error status. A Revenue Transaction Error Logs (RTEL) is logged for the Credit Memo record with the sequencing error details.
- Generate Invoices: When you generate posted invoices by using the [Generate Invoices option on Account or Order](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_generation_for_accounts_orders.htm&language=en_US) record, or via the [Invoice generation API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_invoices_ingestion.htm) invoice numbers are automatically assigned to the posted invoices.
- Generate Credit Memo: When you generate a credit memo by using the [Standalone Credit Memo API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_create_a_standalone_credit_memo.htm), the [Void Credit Memo API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_void_posted_credit_memo.htm), the [Post a Draft Memo API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_post_draft_credit_memo.htm), the [Create and Apply Credit Memo API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_create_and_apply_a_credit_memo.htm), or the [Negative Invoice Lines to Credit Conversion API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_convert_negative_invoice_lines_to_credit.htm), a credit memo number is automatically assigned if the credit memo is posted and matches a unique active sequence policy.
- Invoice Run: When you schedule an invoice run by using the Billing Batch Scheduler, invoice numbers are automatically assigned to all posted invoices.
- Draft to Posted: When you post an invoice or a credit memo, an invoice or credit memo number is automatically assigned to it.
- Preview Invoices: Invoice previews don't create actual Invoice records, so no invoice number is assigned to them.
- Void a Posted Invoice: If you void a posted invoice with an invoice number, the number remains assigned to the voided invoice and can’t be reassigned to another invoice. The credit memo created to void the invoice isn't automatically assigned a credit memo number. This is because the credit memo transitions from a pending status to a voided status without ever being posted. To assign a sequential number to this credit memo, use the [Sequence Assignment API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_sequences_assignment.htm).
- Void a Posted Credit Memo: If you void a posted credit memo with a credit memo number, the number remains assigned to the voided credit memo and can't be reassigned to another credit memo. The credit memo generated as a result of the void operation isn't assigned a credit memo number, because it isn't posted through the standard posting flow.
- Invoice Ingestion: For an ingested draft invoice, an invoice number is assigned during the posting process, provided the invoice aligns with a unique active sequence policy. When an already posted invoice is ingested, the Mandate Sequence Policy for Posted Invoices setting determines whether the invoice is accepted. If you enable this setting, a preexisting invoice number must be supplied in the Invoice Ingestion API payload, as the system won't generate one. If you disable this setting, even an ingested posted invoice without an invoice number is accepted.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note An invoice number isn't assigned if:

- Multiple active sequence policies match the same invoice record.
- No active sequence policies match the invoice.

## Sequence Gap Reconciliation

When you enforce gapless sequence in the sequence policy, the system creates a Sequence Gap Reconciliation record if any gaps are introduced in the sequence. Sequence gap reconciliation applies only to gapless sequences, where unassigned gaps in the sequence are reassigned to matching target object records so the sequence remains continuous.

Every 24 hours, a gap reconciliation scheduled job looks for any gaps in the active gapless sequence policies and stores any missing sequence values in the Sequence Gap Reconciliation record. If required, you can also trigger the Assign Sequences API manually to run the sequence gap reconciliation function.

Here are a few scenarios which could result in gaps:

- Any error occurs during sequential number assignment.
- An invoice with an invoice number associated with a sequence policy is deleted. Similarly, a credit memo with a credit memo number associated with a sequence policy is deleted.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If the invoice or the credit memo with the invoice or credit memo number is deleted, the corresponding record is in Blocked status, so that it isn't reassigned. The record is in Unassigned status if sequence number assignment fails for an invoice or a credit memo.

To see the details about these gaps, from the App Launcher, find and select **Sequence Gap Reconciliation**.