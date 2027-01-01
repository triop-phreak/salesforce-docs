---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3187a65869a0853e55e2117bbf4642e480995212c1223317e306c9d346e0592c
title: Producer Split Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_producer_split_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_producer_split_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3483585f1eea778db45875eda0e1cf859bf59a52f0385aceaefe889f7c91ec8
description: Producer splits refer to the distribution of commission or earnings among multiple producers or salespeople involved in a single sale or policy. Store and maintain producer splits to use them in commission processing.
products:
  - Insurance
release: "264"
---
# Producer Split Management

Producer splits refer to the distribution of commission or earnings among multiple producers or salespeople involved in a single sale or policy. Store and maintain producer splits to use them in commission processing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

## Managing Producer Splits

You can define splits by explicitly naming the producers or by using a role-based approach. It’s important to have a clear and easily managed set of splits that suit your business needs.

## Explicit Producer Split Arrangement Definitions

In certain situations, it’s beneficial to have a producer split arrangement assigned to an insurance policy where each producer is explicitly named with their respective percentages.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

The producer split arrangement has line items that are assigned to John and Bill. When this arrangement is used on an insurance policy, ‌producers get 40% and 30%, respectively.

   
| Line Item | type | producer | percentage |
| --- | --- | --- | --- |
| ProducerSplitArrangementLineItem.Type | Commission | John | 40% |
| ProducerSplitArrangementLineItem.Type | Commission | Bill | 30% |
| ProducerSplitArrangementLineItem.Type | Commission | House | 30% |
| ProducerSplitArrangementLineItem.Type | Bonus | House | 100% |

## Producer Role Split Arrangement Definitions

In situations where the same percentages are used across multiple producers, split arrangement can become cumbersome because it requires creating a producer split arrangement record for every combination of producers, leading to a large number of permutations. In such cases, it’s efficient to use a role-based definition. With this approach, the producer split arrangement specifies the role that receives a percentage. This role-based producer split arrangement works alongside a separate producer split role assignment definition on an insurance policy to indicate which Producer ID is assigned to a role on the Insurance Policy record.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

The producer split arrangement has line items that are assigned to primary and secondary producer roles. When paired with a producer split role assignment record on an insurance policy that designates John as the Primary and Bill as the Secondary, these two producers receive 40% and 30% respectively.

   
| line item | type | producer role | percentage |
| --- | --- | --- | --- |
| ProducerSplitArrangementLineItem.Type | Commission | Primary | 40% |
| ProducerSplitArrangementLineItem.Type | Commission | Secondary | 30% |
| ProducerSplitArrangementLineItem.Type | Commission | House | 30% |
| ProducerSplitArrangementLineItem.Type | Bonus | House | 100% |

## Subsequent Producer Split Arrangements

If you want to further split the arrangement line item, provide the subsequent producer split arrangement in the Subsequent Producer Split Arrangement field when you create a producer arrangement line item. In this scenario, the producer split arrangement line item serves as a pass-through to another producer split arrangement record during processing. This technique is efficient for data organization practices and is an optional way to structure split assignments.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

Consider a scenario where a producer split arrangement line is 40% and the subsequent producer split arrangement is populated with an 80% split for the primary producer and a 20% split for the secondary producer. If a $1000 commission statement is being processed, $400 would be passed from the producer split arrangement line (40%) to the subsequent producer split arrangement. Then, the primary producer receives $320, which is 80% of $400, and the secondary producer receives $80, which is 20% of $400.

## Producer Team Split Definitions

Producers sometimes have a team or multiple teams with whom they share a portion of their commissions. In this scenario, each producer team is defined as a producer record. The producer and the team members are linked through the ProducerRelatedProducer functionality. In this setup, the team record is managed as a record in the producer role-based split and explicit split sections. Additional splitting is then applied through the ProducerRelatedProducer associations.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

Insurance Policy A - Producer shares commission with team:

- Commissions statement line item is $1000
- John gets $700 and Sally $300 as producers
- John then gives $140 to Billy and $70 to Tom

- **[Producer Split Arrangement and Line Items](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_producer_split_arrangement_line_items.htm&release=264.0.0&type=5)**  
    Create a producer split arrangement record and line items to define the percentage of split allocated to each producer, and then associate it with an account or insurance policy. This applies to explicit producer split arrangement definitions, producer role split arrangement definitions, and subsequent producer split arrangements.
- **[Producer Role Assignments](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_producer_split_assignments_overview.htm&release=264.0.0&type=5)**  
    Assign or reassign the producer role at account level and then inherit it to the policy for easy maintenance. Update the producer role for multiple accounts or policies in one go. The producer role assignment is applicable only when you use producer role split arrangement definitions.
- **[Producer Split Assignment](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_producer_split_assignments.htm&release=264.0.0&type=5)**  
    Assign producer split arrangements at the account level and inherit them to the child policies for easy maintenance. Producer split assignment is applicable to only explicit producer split arrangement definitions and producer role split definitions.