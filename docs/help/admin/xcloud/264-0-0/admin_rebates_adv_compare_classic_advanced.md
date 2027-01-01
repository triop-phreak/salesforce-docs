---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f668f67b614c144354fd7ee38b23585601e0a9e5b40c6147e74d04ebb4213d9e
title: Compare Classic Rebate Management and Rebate and Accrual Management Advanced
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_compare_classic_advanced.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_compare_classic_advanced.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edbec9ab3a4cf3c1a68f29a417e4db0fd77630542c31fd92a7d0cdc5f9686278
description: Rebate and Accrual Management Advanced builds on Classic Rebate Management. It adds accrual-based liability tracking and runs calculations on Data 360 with the Accrual and Payout Engine, so you can process high transaction volumes and recognize financial liabilities independently of payouts.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Compare Classic Rebate Management and Rebate and Accrual Management Advanced

Rebate and Accrual Management Advanced builds on Classic Rebate Management. It adds accrual-based liability tracking and runs calculations on Data 360 with the Accrual and Payout Engine, so you can process high transaction volumes and recognize financial liabilities independently of payouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

Use this comparison to understand what each option does and what changes when you move to Advanced.

  
| Capability | Classic Rebate Management | Rebate and Accrual Management Advanced |
| --- | --- | --- |
| What it's for | Calculate rebate payouts when partners meet sales targets | Track financial liabilities (accruals) and calculate payouts |
| Program setting | Execution Type set to Classic | Execution Type set to Advanced |
| Accrual tracking | Calculates accruals for each payout period, using the calculation basis and accrual rate set on the rebate type | Uses dedicated accrual periods with high-frequency recognition (weekly or monthly) on a Data 360 engine, so you track liabilities ahead of payout. |
| Accrual and payout cadence | Accruals follow the same payout-period cadence | Set accrual frequency and logic independently from payout frequency and logic |
| Calculation engine | DPE calculation definitions run in your Salesforce org (one calculation definition per rebate type) | Accrual and Payout Engine — six DPE definitions that run in sequence on Data 360 |
| Scale and performance | Runs on Salesforce core | Processes millions of records on Data 360 with Batch Transforms, without impacting the core org |
| Aggregation dimensions | Rebate Member Product Aggregate (member and product) | Anchors in Data 360 — up to 5 (account, product, and 3 custom such as region, territory, or channel) |
| Benefit mapping | Mapped through Rebate Member Product Aggregate | Mapped through the Payout Source Field on benefit mappings |
| Transaction input | Transaction Journal | Transaction Journal, or the `AccrualAndPayoutInputDayIngest` data lake object (DLO) directly in Data 360 |
| Adjustments | Payout adjustments | Accrual adjustments and payout adjustments |
| Key objects | Standard rebate objects | Adds accrual periods, accrual sources, data lake objects (DLOs), and Rule Meta and Input Meta objects |