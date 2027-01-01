---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9f71d6ff6191eb41fc416f0888468af22f74c7db560f32ecc3d8365ac4a9e39
title: How Contract Transactions Are Generated
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_contract_transactions_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_transactions_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45e0b3a82ed1c2aa7a6f599df906f79b55cbd3c273d197495f79d6ea93812cce
description: Invoke the contract transaction generation process to aggregate eligible policy transactions into contract-level transaction records.
products:
  - Insurance
release: "264"
---
# How Contract Transactions Are Generated

Invoke the contract transaction generation process to aggregate eligible policy transactions into contract-level transaction records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Contract transactions aren’t generated automatically when a policy is issued, endorsed, renewed, or canceled. Instead, invoke the contract transaction generation process by using the Generate Insurance Contract Transactions API or the equivalent invocable action in a Salesforce flow. For example, you can invoke this process on a recurring schedule or after a batch of policy transactions is posted.

The process runs asynchronously and returns a job ID that you can use to track the job. It aggregates eligible policy transactions for the contract into contract transaction headers and details. The process creates Insurance Contract Transaction records, grouped by transaction category. Each transaction record can have associated Insurance Contract Transaction Detail records that break down the aggregated amounts.

## Where Generation Fits in the Contract Lifecycle

- **Contract issuance:** When the contract is issued, its transaction detail level is set. This level determines the hierarchy of details generated for contract transactions.
- **Policy transaction generation:** Policy activities generate the underlying policy transactions. These transactions are the source records for contract transaction generation.
- **Contract transaction generation:** Invoke the generation process to aggregate eligible policy transactions into contract-level transaction records.
- **Subsequent policy activity:** Later endorsements, cancellations, and renewals generate additional policy transactions. Invoke contract transaction generation again to aggregate eligible transactions.
- **Billing and reconciliation:** Billing and downstream systems can use the generated contract transactions for financial processing and reconciliation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Contract transaction generation is an invoked aggregation process. It doesn’t run automatically when a policy lifecycle event occurs.

## Transaction Categories

The transaction category identifies the type of policy activity that a contract transaction represents.

- **Issuance:** Member policies were issued.
- **Endorsement:** Existing member policies were adjusted during the contract term.
- **Renewal:** Member policies were created for the next contract term.
- **Cancellation:** Member policies were canceled. Prorated premium, tax, and fee amounts for the refunded period appear as negative values.

## Transaction Detail Levels

The transaction detail level configured on the contract determines how much detail each contract transaction contains.

 
| Detail Level | What the Transaction Details Show |
| --- | --- |
| Plan | A detail for each group class and plan. |
| Coverage | Plan details, with a breakdown by coverage beneath each plan. |
| Charge | Coverage details, with premium, tax, and fee amounts beneath each coverage. |

A charge type with a zero or absent amount doesn’t produce a detail row.

#### See Also

- [How Contract Transaction Totals Are Calculated](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_transaction_totals.htm&release=264.0.0&type=5 "The contract transaction total comes from root-level amounts, and coverage-level and charge-level details break those amounts down without adding to them.")
- [Find Contract Transactions](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_find_contract_transactions.htm&release=264.0.0&type=5 "Open the Insurance Contract record to review generated contract transactions and their details.")