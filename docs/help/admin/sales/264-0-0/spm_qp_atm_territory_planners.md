---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd6e29cca57b76ec20e890f73c853d0315e2a21dae60e986de6aa1d6f4939d32
title: "Territory Planning: Distribute Goals and Balance Territories"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spm_qp_atm_territory_planners.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spm_qp_atm_territory_planners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6edfcea1a1898da422a3828cd8f97a23ea7a631a757d9cc416677c213b1148df
description: During the territory planning phase, sales operations and territory planners distribute goals and analyze territory balance. Because planners function as salesforce administrators in this context, they have full visibility into allocation methods, bucketing strategies, and logic adjustments.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Territory Planning: Distribute Goals and Balance Territories

During the territory planning phase, sales operations and territory planners distribute goals and analyze territory balance. Because planners function as salesforce administrators in this context, they have full visibility into allocation methods, bucketing strategies, and logic adjustments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td></tr></tbody></table>

## Target Allocation Methods

To model relative account value, you can allocate top-down targets by using several methods. These approaches help you understand how targets shift when you add or remove accounts from a territory:

- **Even Allocation:** Distributes the target equally across all eligible accounts.
- **Weighted Allocation:** Distributes the target based on a numeric field, such as annual revenue or employee count.
- **Bucketing:** Groups accounts by shared characteristics (such as Account Grade or Industry) and allocates targets at the group level before distributing them to individual accounts. This grouping reduces complexity for large account volumes.

## Integrate Bottom-Up Inputs

Bottom-up targets reflect field input regarding expected performance at specific accounts. Account Target Management respects this input while automating the rest of the plan:

- **Preservation:** Accounts with existing bottom-up targets retain those values.
- **Redistribution:** The system distributes the remaining top-down target across accounts that lack bottom-up input.
- **Logic:** The system treats null and zero values differently to preserve intent. For example, a "0" indicates no potential, while "null" indicates that no one has provided input yet.

## Overrides and Adjustments

When specific accounts require manual adjustment, Territory Planners use overrides. Overrides change values while preserving the original context, including the calculated target and the reason for the change. This override keeps the plan transparent and auditable.

## Evaluate Territory Balance

Account targets roll up to territories to provide a bottom-up view of a territory's potential. Compare these values to ensure balance:

- Total Account-Derived Targets vs. Territory Financial Goals.
- Territory A vs. Territory B load balancing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note The sum of account targets need not match the territory’s financial goal exactly. These comparisons provide directional guidance to help you identify an oversaturated or underserved territory.