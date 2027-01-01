---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 707e6fe1f997344ba0c7e4a1f6c5c737131a0fc9be77b544bb537e4134fb8e15
title: Understand Transactions and Transaction Details for Price Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_understand_transactions_and_transaction_details_for_price_changes_milestone.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_understand_transactions_and_transaction_details_for_price_changes_milestone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 302ff2765590cb7844f1eb6d3a2923d53a84c484b5cfc3842f8234a6ad4ce5c7
description: Review the financial records generated from price change endorsements.
products:
  - Insurance
release: "264"
---
# Understand Transactions and Transaction Details for Price Changes

Review the financial records generated from price change endorsements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Insurance Billing and Revenue Cloud Billing add-ons</td></tr></tbody></table>

Price changes during an endorsement generate records that capture the financial impact of the update. These records track the delta (difference) between the latest version of the policy and its previous version.

## Insurance Policy Transactions

An Insurance Policy Transaction provides a summary of the price change.

After a price-only endorsement, the transaction includes:

- Category: Endorsement
- Transaction Amount: Change in total premium
- Transaction Fee: Change in total fees
- Transaction Tax: Change in total tax
- Transaction Commission: Change in total commission
- Total Transaction Amount: Sum of all changes
- Effective From Date: Endorsement date

All transactions are linked to the original policy, allowing you to track changes across multiple endorsements.

## Transaction Details

Transaction Details break down the price change across policy components.

The system generates detailed records for coverages, assets, participants, and surcharges.

Each record represents a single charge type for premium, fee, tax, or commission.

## Milestone Billing

When you apply milestone billing, the system automatically creates a Billing Milestone Plan. This plan contains Billing Milestone Plan Items, which represent the specific breakup of the transaction amount.

- Positive changes are billed over time
- Negative changes are applied as credits over time

These amounts are used to generate invoice lines according to the milestone plan.