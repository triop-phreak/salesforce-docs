---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d892f3d548ab82476c3d00c00fb614e3812b1f096161aeb4d96e4fdf2f32510
title: Member Engagement Attributes Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/engagement_attribute_how.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.engagement_attribute_how.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26e4f0c0ba4dde1ca250b38643ca85f34487e30bd87062e6b291ad2f29c2acd1
description: Before you create engagement attributes for your loyalty program, learn about the workflow for engagement attributes.
products:
  - Loyalty Management
release: "264"
---
# Member Engagement Attributes Workflow

Before you create engagement attributes for your loyalty program, learn about the workflow for engagement attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Create Engagement Attributes

An engagement attribute is used to track a specific member's behavior. When defining an engagement attribute, decide the duration of each period, the attribute's target, and whether you want to track the member progress for each period or across periods.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example The program manager of the Cloud Kicks Inner Circle creates two engagement attributes:

     
| Name | Value Reset Frequency | Reset Value On | Target Value | Overwrite Attribute Current Value | Details |
| --- | --- | --- | --- | --- | --- |
| In-App Purchases per Month | Monthly | 1 | 5 | No | The attribute's period duration is one month and the member must log in at least five times a month to be eligible for a reward. The members' progress for each period is tracked by unique records, not by a single record. |
| Orders above $500 | Custom | 365 | N/A | Yes | The attribute's period duration is one year but the attribute doesn't have a target value. Also, the members' progress is tracked across periods and the members' current value for a year is overwritten by the value from the next year. |

## Update Members' Progress for Engagement Attributes

You can update members' progress for an engagement attribute only by using loyalty program process rules. Use these member engagement attribute-specific actions in loyalty program process rules:

- Update Current Value for Member Attribute: Update the member's progress in achieving the target value of an engagement attribute.
- Get Member's Attributes Values: Get the details of a member's progress for an engagement attribute.

You can update a member's progress, use a condition to check whether the member has achieved the attribute's target, and reward the member for achieving the target. You can also get the member's latest engagement attribute details to help with other processes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example Here's how a rule is designed to update members' progress and reward members for achieving the target of the In-App Purchases per Month engagement attribute:

1. A condition checks whether the channel of the transaction journal is In-App.
2. The Update Current Value for Member Attribute action increases the member's current value for the engagement attribute by 1.
3. A condition verifies whether the member achieved the target value of the engagement attribute.
4. The Issue Voucher action issues a voucher to the member.
5. The Get Member's Attributes Value action gets the current value of the member for the In-App Purchases per Month engagement attribute.

In another rule, the latest details of the member's engagement attribute is fetched to check whether the member is close to achieving the target. A formula in a condition checks whether the member is close to achieving the target and a voucher is issued to encourage the member to achieve the target.

## Reward Members for Achieving Engagement Attribute Target

You can either issue vouchers or credit points to members for achieving the target of an engagement attribute. In the rule that updates a member's progress for an engagement attribute, use a condition to check whether the member has achieved the target value. You can then use the Credit Points action or the Issue Voucher action as a child step of the condition to reward the member.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example In the rule that updates a member's progress for the In-App Purchases per Month attribute, a condition verifies whether the member's current value has reached the target value. The Issue Voucher action is added as the child step of the condition. Whenever a member's updated current value for an engagement attribute reaches the target value, a voucher is issued.

## Reset Members' Current Value for an Engagement Attribute

A member's current value for an engagement attribute is automatically reset in these scenarios.

 
| Scenario | What Happens |
| --- | --- |
| The member achieves the target value of the engagement attribute. | The member's current value is reset to zero after the rule updates the member’s current value. |
| A period of the member's engagement attribute has ended. For this engagement attribute, the member's progress is tracked for every period. | The member's current value is reset to zero when the rule updates the member's current value after the end date of the period. |

## Track Members' Progress

After you update a member's progress for an engagement attribute, you can track the member's progress by using Loyalty Program Member Attribute Value records. A Loyalty Program Member Attribute Value record is created when a member's progress in achieving the engagement attribute target is updated for the first time during a period. If a member's progress is tracked across periods, then one Loyalty Program Member Attribute Value record tracks the member's progress across the lifecycle of the attribute. If the member's progress is uniquely tracked for each period, then Loyalty Program Member Attribute Value records are created for each period.

## Decrease Member’s Current or Cumulative for Cancellations

A member's current value for an engagement attribute isn't automatically decreased for whenever they cancel the activity due to which the value was increased. For example, if a member’s current value isn’t decreased after a member cancels a transaction for which their engagement attribute’s current value was increased.