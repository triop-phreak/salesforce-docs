---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 178da64353cdfcb104a7aa67828891e2f74746b69962a930ccf6ca915e904493
title: Find Contract Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_find_contract_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_find_contract_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3681d68bf65525362ce025c377abbab7360792905ecc7d9f0ed7728f48f52afe
description: Open the Insurance Contract record to review generated contract transactions and their details.
products:
  - Insurance
release: "264"
---
# Find Contract Transactions

Open the Insurance Contract record to review generated contract transactions and their details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

To review generated contract transactions, open the Insurance Contract record and configure its Related tab to display the Insurance Contract Transaction related list.

Each Insurance Contract Transaction record represents a contract-level transaction. Open the record to view its associated Insurance Contract Transaction Detail records, which break down the aggregated premium, tax, and fee amounts.

The relationship is Insurance Contract, then Insurance Contract Transaction, then Insurance Contract Transaction Detail.

For related policy lifecycle operations, see [Apply Contract Changes to Member Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_apply_contract_changes.htm&release=264.0.0&type=5 "Update the affected member policies in one bulk operation from the endorsed contract configuration.") and [Renew Group Insurance Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_renew_group_insurance_policies.htm&release=264.0.0&type=5 "Create member policies in bulk for the plans selected on a renewal census.").