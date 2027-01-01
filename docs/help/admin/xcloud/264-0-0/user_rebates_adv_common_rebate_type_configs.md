---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca2641452cbd71a5590484f6a89c829f8ba58247041f5d9569f324436240a3c7
title: Common Rebate Type Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_adv_common_rebate_type_configs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_adv_common_rebate_type_configs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f84ce9c9a3cefa9ef12c7fb5e217af744e407f887798ececd8aaad211b1aae3
description: Use different rebate types to reward members based on sales volume, revenue targets, or growth.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Common Rebate Type Configurations

Use different rebate types to reward members based on sales volume, revenue targets, or growth.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

## Volume-Based Rebate Type

Reward members for attaining specific sales volumes. Partners receive incremental benefits for achieving higher quantity thresholds. The accrual for a period depends on transaction quantity.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example

- Amount per unit: Accrues $2 per unit when the transaction quantity is less than 1,000 units, and $3 per unit when the transaction quantity exceeds 1,000 units.
- Percentage of revenue: Accrues 2% of total revenue when the transaction quantity is less than 5,000 units, and 5% when the transaction quantity exceeds 5,000 units.
- Calculation Type: Aggregate Based
- Measure Type: Amount per Unit or Percentage of Revenue
- Measure Field: Quantity
- Calculation Method: Retrospective or Stepped

## Revenue-Based Rebate Type

Reward members for attaining specific revenue targets. Partners receive incremental benefits for attaining higher revenue thresholds. The accrual for a period depends on the transaction amount. For example:

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example

- Amount per unit: Accrues $2 per unit when the transaction amount is less than $10,000, and $3 per unit when the transaction amount exceeds $10,000.
- Fixed amount: Accrues a fixed $500 when the total transaction amount exceeds $10,000 for the Compactor product category.
- Calculation Type: Aggregate Based
- Measure Type: Amount per Unit or Fixed Amount
- Measure Field: Revenue

## Flat Rebates

Reward your partners with a flat rebate for attaining specific thresholds. Use this rebate type when you don't want to scale your payouts.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example

- Fixed amount: Offers a $10 rebate per transaction for the Compactor products, and a $20 rebate per transaction for the Hammer products.
- Percentage of revenue: Offers a rebate of 10% of the current revenue for all transactions after the total quantity exceeds 1200 units.
- Calculation Type: Per Transaction or Aggregate Based
- Measure Type: Fixed Amount or Percentage of Revenue