---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5fb920f951b9b392d7b802f2b5b7ec1cf14963e1b81e11a19bec203ffd1e1c8
title: Understand Contract Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_contract_transactions_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_transactions_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52590ce1b3dc957e00b84aeee3f20fe0a497da1d86eba3ef87b379d4104cb7da
description: A contract transaction summarizes the financial activity of policy transactions under a group insurance contract.
products:
  - Insurance
release: "264"
---
# Understand Contract Transactions

A contract transaction summarizes the financial activity of policy transactions under a group insurance contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

A contract transaction aggregates premium, tax, and fee amounts from the member policies associated with a group insurance contract into contract-level financial records. Each contract transaction includes transaction details that break down the aggregated amounts.

## Contract Transactions and Policy Transactions

Contract transactions and policy transactions represent the same financial activity at different levels.

  
| Record | Level | What It Shows |
| --- | --- | --- |
| Insurance Policy Transaction | Individual member policy | The prior premium, resulting premium, and difference for that policy, including prorated amounts. |
| Insurance Contract Transaction | Entire contract | The combined financial activity from the policy transactions aggregated for the contract. |

Use a policy transaction to review one member’s amounts. Use a contract transaction to review the total for the group.

- **[How Contract Transactions Are Generated](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_transactions_generation.htm&release=264.0.0&type=5)**  
    Invoke the contract transaction generation process to aggregate eligible policy transactions into contract-level transaction records.
- **[How Contract Transaction Totals Are Calculated](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_transaction_totals.htm&release=264.0.0&type=5)**  
    The contract transaction total comes from root-level amounts, and coverage-level and charge-level details break those amounts down without adding to them.
- **[Find Contract Transactions](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_find_contract_transactions.htm&release=264.0.0&type=5)**  
    Open the Insurance Contract record to review generated contract transactions and their details.

#### See Also

- [Apply Contract Changes to Member Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_apply_contract_changes.htm&release=264.0.0&type=5 "Update the affected member policies in one bulk operation from the endorsed contract configuration.")
- [Renew Group Insurance Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_renew_group_insurance_policies.htm&release=264.0.0&type=5 "Create member policies in bulk for the plans selected on a renewal census.")