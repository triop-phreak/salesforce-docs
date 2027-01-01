---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9be1acebb2bd98318fe4e1e06028b056bda8257afe18a9374df5e6a3468ca709
title: Understand Transactions and Transaction Details for Price Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_understand_transactions_and_transaction_details_for_price_changes_upfront.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_understand_transactions_and_transaction_details_for_price_changes_upfront.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8912aaccc77e225b0470248a418a60bd57fcd2fa1f59cc5669b3f84b65fd0e49
description: Review the financial records generated from price change endorsements.
products:
  - Insurance
release: "264"
---
# Understand Transactions and Transaction Details for Price Changes

Review the financial records generated from price change endorsements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

Price changes during an endorsement generate records that capture the financial impact of the update. These records track the delta (difference) between the latest version of the policy and its previous version.

## Insurance Policy Transactions

Insurance Policy Transaction provides a summary of the price change.

After a price-only endorsement, the transaction includes:

- **Category:** Endorsement
- **Transaction Amount:** Change in total premium
- **Transaction Fee:** Change in total fees
- **Transaction Tax:** Change in total tax
- **Transaction Commission:** Change in total commission
- **Total Transaction Amount:** Sum of all changes
- **Effective From Date:** Endorsement date

All transactions are linked to the original policy, and you can track changes across multiple endorsements.

## Transaction Details

Transaction Details break down the price change across policy components.

The system generates detail records for:

- Coverages
- Assets
- Participants
- Surcharges

Each record represents a single charge type: Premium, Fee, Tax, or Commission.

Values in these records reflect increases or decreases in price for each component.