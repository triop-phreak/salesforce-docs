---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2f05f91d48ad51449885fc1fa5ec15d702a7aadd2281cb9bdaa38e6e04d6432
title: Fraud Analytics Dashboard in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_tableau_next_fraud_analytics_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tableau_next_fraud_analytics_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd32ea0f865e17542db33b8e63a3df99e732160a6dadc4ab673641f3e018ed82
description: Detect potential loyalty fraud by monitoring accruals, redemptions, and manual adjustments against thresholds that you select on the dashboard. Filter global views by program, location, tier group, and duration to isolate specific datasets. Then use dedicated tabs for accruals, redemptions, members, and agents to analyze transaction patterns across touchpoints and users.
products:
  - Loyalty Management
release: "264"
---
# Fraud Analytics Dashboard in Tableau Next

Detect potential loyalty fraud by monitoring accruals, redemptions, and manual adjustments against thresholds that you select on the dashboard. Filter global views by program, location, tier group, and duration to isolate specific datasets. Then use dedicated tabs for accruals, redemptions, members, and agents to analyze transaction patterns across touchpoints and users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

Here’s the list of metrics available on the various tabls of the dashboard.

## Accruals Tab

 
| Metric | Description |
| --- | --- |
| Total Accrual Transactions | The total count of accrual transactions for members who exceed the accrual threshold. |
| Members (Transactions) | The total number of loyalty program members whose accrued points exceed the threshold. |
| Total Accruals | The loyalty program members whose accrual transactions exceed the threshold. |
| Members (Points Accrued) | The total number of loyalty program members whose accrual transaction count exceeds the threshold. |

## Redemptions Tab

 
| Metric | Description |
| --- | --- |
| Total Redemption Transactions | The total number of redemption transactions for members who exceed the redemption threshold. |
| Members (Transactions) | The total number of loyalty program members whose redemption transactions exceed the threshold. |
| Total Redemptions | The total points redeemed by loyalty program members whose redeemed points exceed the threshold. |
| Members (Points Redeemed) | The total number of loyalty program members whose redeemed points exceed the threshold. |

## Member Service Tab

 
| Metric | Description |
| --- | --- |
| Members | The total number of loyalty program members whose manually adjusted points exceed the threshold. |
| NQP | The total manually adjusted redeemable points for members exceeding the threshold. |
| QP | The total manually adjusted qualifying points for members exceeding the threshold. |

## Agent Tab

 
| Metric | Description |
| --- | --- |
| Agents | The total number of agents whose manually adjusted points exceed the threshold. |
| NQP | The total manually adjusted redeemable points for agents exceeding the threshold. |
| QP | The total manually adjusted qualifying points for agents exceeding the threshold. |