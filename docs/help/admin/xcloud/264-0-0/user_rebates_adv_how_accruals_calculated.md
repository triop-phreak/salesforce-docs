---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a1807684a4921f95a0c61e0941d7203a3b7c50cbc17e951edb21a098f89c510
title: How Are Accruals Calculated?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_how_accruals_calculated.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_how_accruals_calculated.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74984ff759395a7b4545e171243f07d74e8fbd4bf480ab737c3f5db8c55f8c1e
description: Define the calculation basis of a rebate type and add an Accrual Frequency to specify how often to track financial liabilities. In the Advanced engine, you can decouple accruals from payouts to recognize accounting liabilities more frequently than cash disbursements.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# How Are Accruals Calculated?

Define the calculation basis of a rebate type and add an Accrual Frequency to specify how often to track financial liabilities. In the Advanced engine, you can decouple accruals from payouts to recognize accounting liabilities more frequently than cash disbursements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

Understand how these fields on a Program Rebate Type record determine how accruals are calculated in the Advanced engine.

 
| Field | Description |
| --- | --- |
| Accrual Frequency | Select a dedicated accrual frequency (Weekly, Monthly) independent of the payout frequency. |
| Accrual Calculation Method | Select the calculation method for your accrual logic. Use Retrospective to apply the full qualified benefit value, or Stepped to apportion values across tier boundaries. |
| Measure Type | Select the type of reward that you want to offer for the rebate type. Types of rewards include Amount Per Unit, Percentage of Revenue, Fixed Amount, and Custom. |
| Measure Field | Field in the specified aggregation object based on which accruals are calculated. |
| Calculation Basis | Select Accrual to enable accrual calculations for Advanced rebates. |
| Aggregation Criteria | Defines how transactions are grouped for accrual calculations. By default, the engine aggregates by Member only. To track accruals by additional dimensions such as Product, Region, Territory, or Channel, configure Program Rebate Type Aggregation Field records to add up to three custom anchors (Anchor1, Anchor2, Anchor3). |