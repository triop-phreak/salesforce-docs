---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 234a7c7e0d9b01279af09cf953eae11f7bd57ba67359c2e02af5309021957d80
title: Track Redemptions and Associated Accruals with Traceability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_configure_traceability_loyalty_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_configure_traceability_loyalty_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1506c796886d4f09967b2dbd471c799819f5ed1d7137609f11ac504f8e6e4e21
description: After you enable and configure traceability, use Traceability Loyalty Ledger records to view the link from every point redemption to its accrual source.
products:
  - Loyalty Management
release: "264"
---
# Track Redemptions and Associated Accruals with Traceability

After you enable and configure traceability, use Traceability Loyalty Ledger records to view the link from every point redemption to its accrual source.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Advanced</td></tr></tbody></table>

## View Source Credit and Target Debit Loyalty Ledgers

When a loyalty process processes a redemption transaction journal, the process creates a debit loyalty ledger and traceability loyalty ledgers. Use the traceability ledgers to view details of the associated credit ledgers and the points consumed from each credit ledger. If a debit transaction consumes points from multiple credit transactions, a separate traceability record is created for each association.

Every loyalty ledger record includes two related lists.

- Source Credit Loyalty Ledgers: On a debit, expiry, or transfer ledger record, use this list to see the original credit transactions are the source for the redemption.
- Target Debit Loyalty Ledgers: On a credit ledger record, use this list to see the transactions that consumed the points from the points.

## View Subtypes

Use the Loyalty Program Currency Subtype field on loyalty ledgers to track the currency subtype associated with each accrual transaction.

If a traceable non-qualifying currency doesn’t have a currency subtype defined, the related credit loyalty ledgers don't contain a value for the currency subtype. In such cases, the currency subtype of the credit ledger is referred to as Base.