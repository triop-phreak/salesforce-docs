---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b358ef0b2a4aadd49d71179d574a0652a976344334ec95ec5f07161785613c0e
title: Apply Promotions and Update Members' Progress
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/track_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.track_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2147d9290f1bac4cf6293c3c3fe99101f8db8002302c966bfc262b748cb9dfcd
description: When processing transaction journals, use Flow actions to find promotions that are applicable for a transaction and the transaction's associated member. Use the Apply Promotion template flow to apply selected promotions to members. The flow template can credit points or issue a voucher.
products:
  - Loyalty Management
release: "264"
---
# Apply Promotions and Update Members' Progress

When processing transaction journals, use Flow actions to find promotions that are applicable for a transaction and the transaction's associated member. Use the Apply Promotion template flow to apply selected promotions to members. The flow template can credit points or issue a voucher.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

Specify how to determine the applicable promotions for members based on what's used to define your promotion audience: Data Cloud or Campaigns.

## Promotion Audience Defined Using Data Cloud

If Data Cloud segments define the target audience for promotions, use these Flow actions to determine which promotion is applicable for a transaction:

  
| Sequence | Flow Action | Description |
| --- | --- | --- |
| 1 | [Get Loyalty Promotions for Transactions](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_promotion_action_transaction.htm&release=264.0.0&type=5 "The Get Loyalty Promotions for Transactions action lists promotions that you can offer for a transaction. The action uses predefined filter criteria to decide eligible promotions.") | Filters promotions that are applicable for the transaction. |
| 2 | [Get Loyalty Promotions for Data Cloud](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_promotion_action_cdp.htm&release=264.0.0&type=5 "Use the Get Loyalty Promotions for Data Cloud action to determine the promotions applicable to a member based on the member's Data Cloud market segment. The action provides a list of promotions that are associated with the market segment a member belongs to.") | Filters promotions based on the member's Data Cloud segment. |

## Promotion Audience Defined Using Campaigns

If Campaigns define the target audience for promotions, use Campaign data in Apex or Flows to decide which promotion is applicable for a transaction:

 
| Sequence | Task |
| --- | --- |
| 1 | Use the Get Loyalty Promotions for Transactions action to filter promotions that are applicable for the transaction. |
| 2 | Get the Contact record of the loyalty program member associated with the transaction journal. |
| 3 | Get the Campaign Member record that's associated with the Contact record. |
| 4 | Use the list of promotions provided by the Get Loyalty Promotions for Transactions action to check which promotion is applicable for the member. |

## Template Apply Promotion Flow

After determining a transaction's applicable promotion, use the Apply Promotion template flow to:

 
| Promotion Type | Action |
| --- | --- |
| Standard | Credit points or issue a voucher based on the fulfillment action of the applicable promotion. |
| Cumulative | Increase the member's usage towards achieving the applicable promotion's target. Check whether the member has achieved the promotion's target and credit points or issue a voucher based on the fulfillment action of the promotion. |

To calculate the number of points to credit for a promotion, the Apply Promotion template flow considers the points factor of the promotion.

To use the Apply Promotion flow template, make a copy of the template, and then define how the flow gets the promotion details to apply for the members.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

A loyalty program member completes three transactions in a month. For the first two transactions, the member accrues 200 points and 400 points respectively. In the third transaction, the member redeems 150 points. A different promotion is applicable for each transaction.

For the first transaction, a standard promotion that issues a voucher to members is applicable. The flow issues a voucher to the member for the voucher definition that's related to the promotion.

For the second transaction, a standard promotion with a point factor of 2 is applicable. The flow checks the promotion's point factor and credits 800 points to the member.

The third transcation is eligible for a cumulative promotion that credits 500 points when the member meets the target of 4. For the promotion, the member's cumulative usage towards the promotion is updated to 1 by the flow. When the member achieves the promotion's target, the flow updates the member's cumulative promotion usage to 4 and credits 500 points to the member.