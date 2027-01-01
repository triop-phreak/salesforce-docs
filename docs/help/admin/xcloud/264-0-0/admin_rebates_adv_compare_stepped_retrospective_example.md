---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71ec095af46700cc39ade51bb55640a651f4a5b075824a1fb442af270123b64b
title: Compare Stepped and Retrospective Calculation Methods (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_compare_stepped_retrospective_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_compare_stepped_retrospective_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3dbbdc6b28172b44af3e6d4689b9fe00b2f4eda9fb5377d9d33729997bed340
description: This example contrasts how the same transaction volume produces different financial output and source records depending on whether the rebate type uses the Stepped or Retrospective calculation method.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Compare Stepped and Retrospective Calculation Methods (Example)

This example contrasts how the same transaction volume produces different financial output and source records depending on whether the rebate type uses the Stepped or Retrospective calculation method.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

## Benefit Tier Structure

A volume-based rebate type is configured with these benefit tiers:

- **Tier 1 (0 to 100 units):** $2 per unit
- **Tier 2 (101 to 300 units):** $4 per unit

## Transaction Data

Member **Apex Logistics** records a total transaction quantity of **250 units** in the monthly period.

## Method Comparison

     
| Calculation Method | Tier 1 Portion | Tier 2 Portion | Total Calculated Amount | Accrual / Payout Sources Created | Explanation |
| --- | --- | --- | --- | --- | --- |
| Retrospective | N/A | 250 units × $4 | $1,000 | 1 | Reaching Tier 2 applies the $4 rate retroactively to all 250 units transacted in the period. |
| Stepped | 100 units × $2 = $200 | 150 units × $4 = $600 | $800 | 2 | Each tier rate applies only to units within that tier boundary ($200 for Tier 1 + $600 for Tier 2). |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note The Stepped method generates separate Accrual Source or Payout Source records for each tier threshold crossed during processing, providing granular line-item tracking for audit purposes.