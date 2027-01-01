---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a2aadf10a6a3db43dfbcb369a88a2f2d3f50b29afb84e1fad7f7b2241291f31
title: Recalculate Payouts for Closed Periods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_recalculate_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_recalculate_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3e857009e9e5ccad2f394ab7a84d59663b0a29afabd8af3702af95495d9ff89
description: Recalculate payouts for past periods or for periods when you need a recalculation due to changes in incentive structure. The rebate flows run at regular intervals to calculate payouts for all active periods. On the payout calculation date, the payout period is set to Closed and associated member payouts are set to Calculated. To reconsider such periods for payout processing, modify the payout records and run the flow again.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Recalculate Payouts for Closed Periods

Recalculate payouts for past periods or for periods when you need a recalculation due to changes in incentive structure. The rebate flows run at regular intervals to calculate payouts for all active periods. On the payout calculation date, the payout period is set to Closed and associated member payouts are set to Calculated. To reconsider such periods for payout processing, modify the payout records and run the flow again.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

Recalculate payouts for a period in these situations.

- Transactions for a payout period are submitted by the member after the period is closed.
- The payout calculation resulted in errors.
- The benefit structure and terms changed after the payout was calculated for a period.

- **[Recalculate Payouts with No Change in Benefits](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_recalculate_payouts.htm&release=264.0.0&type=5)**  
    Recalculate the payouts when a member submits the transactions after a payout period is closed, or when there’s an error in calculating payouts.
- **[Recalculate Payouts Due to Changed Benefits](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_recalculate_payouts_change_benefits.htm&release=264.0.0&type=5)**  
    You can recalculate the payouts generated for a rebate program member when the member benefits change due to changed requirements.