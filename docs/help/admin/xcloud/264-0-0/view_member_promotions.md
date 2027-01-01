---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c4a29dcd178b41afb3ea546101c81f83ce1dd007ab8ce12970b6ca24e24bced
title: View and Track Member Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/view_member_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.view_member_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e509de1a0be03488ca99ad73d8a3b68d49c988db3d42319de6a329a02279ad9
description: View the promotions offered to a member in the loyalty program. For Cumulative type promotions, you can track the member's progress towards achieving the promotion's target usage.
products:
  - Loyalty Management
release: "264"
---
# View and Track Member Promotions

View the promotions offered to a member in the loyalty program. For Cumulative type promotions, you can track the member's progress towards achieving the promotion's target usage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

You can view the list of promotions assigned to a member on the Loyalty Program Member Promotion related list of a Loyalty Program Member record. From the related list, you can create a Loyalty Program Member Promotion record to associate a promotion with the member. For cumulative promotions, you can view and update the member's progress towards achieving the promotion target on the Loyalty Program Member Promotion record.

These are the key fields of a Loyalty Program Member Promotion record:

 
| Field | Description |
| --- | --- |
| Cumulative Usage Target | The value which the associated member must achieve to be eligible for the promotion's fulfillment action. |
| Cumulative Usage Completed | The value which the associated member has achieved to date towards achieving the promotion's target. |

On achieving the target value for a cumulative promotion, members must be rewarded based on the fulfillment action of the promotion. Use the [Apply Promotions](https://help.salesforce.com/s/articleView?id=xcloud.track_promotions.htm&type=5&language=en_US) template flow to apply promotions for eligible transactions.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)

Tip To automate the process of associating a cumulative promotion to a member or updating a member's cumulative promotion progress, use the [Update Progress For Cumulative Promotion Usage](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_promotion_action_cumulative.htm&type=5&language=en_US) action in Flows. The action is added by default in the [Apply Promotions](https://help.salesforce.com/s/articleView?id=xcloud.track_promotions.htm&type=5&language=en_US) template flow.