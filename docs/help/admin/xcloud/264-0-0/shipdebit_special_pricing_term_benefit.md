---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ae8880ca431681096054678ad82391cfafba6df3267ea85d2509efa5b0f042c
title: Create a Special Pricing Term Benefit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_special_pricing_term_benefit.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_special_pricing_term_benefit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 000eb811e9057aee69cf6c45b202e57a9dee396e0dc077e9c979c710056624be
description: Rebate program managers can create special pricing term benefits for a special pricing term to define a tiered ship and debit incentive structure with qualifying ranges and incentives for each range. Differentiate the reference prices or discounts that partners get by the quantity of products they sell, the period they sell the products in, or both.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create a Special Pricing Term Benefit

Rebate program managers can create special pricing term benefits for a special pricing term to define a tiered ship and debit incentive structure with qualifying ranges and incentives for each range. Differentiate the reference prices or discounts that partners get by the quantity of products they sell, the period they sell the products in, or both.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Ship and Debit Process Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11691e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11691e63 ">To create a Ship and Debit Program:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11691e63 ">Ship and Debit Process Management Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From a Rebate Partner Special Pricing Term record, click **New** on the Benefits related list of the Related tab.
2. Provide these details.
    
    | Field | Description |
    | --- | --- |
    | Rebate Partner Special Pricing Term | The Rebate Partner Special Pricing Term that you associate a special pricing term benefit to. When you create special pricing term benefits from the Related tab of a special pricing term, this value defaults to the current special pricing term. |
    | Name | Name of the special pricing term benefit. |
    | Minimum Quantity | The minimum quantity of a product in a transaction that’s eligible for the special pricing term benefit. The unit of measure for this value is specified in the Product Unit Quantity of Measure field of the associated special pricing term. |
    | Maximum Quantity | The maximum quantity of a product in a transaction that’s eligible for the special pricing term benefit. The unit of measure for this value is specified in the Product Unit Quantity of Measure field of the associated special pricing term. |
    | Effective Start Date | The date that the rebate program member becomes eligible for the special pricing term benefit. |
    | Effective End Date | The date until when the rebate program member is eligible for the special pricing term benefit. |
    | Reference Price Per Unit | The price of a product unit applied as part of a special pricing term benefit. |
    | Discount | The discount applied as a part of the special pricing term benefit. |
    | Discount By Percent | Indicates whether the discount is given by percentage (true) or amount (false). |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)
    
    Note You must specify the Maximum Quantity and Minimum Quantity fields, the Effective Start Date and Effective End Date fields, or both sets of fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)
    
    Note Special pricing term benefit records that are related to the same special pricing term can’t have overlapping minimum and maximum quantity values or effective start and end date and times.
3. Save your changes.
    
    ![A rebate partner special pricing term beneft record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/shipdebit_term_benefit.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example A manufacturer creates two special pricing terms for their partners.

    
| Name | Rebate Program Member | Product | Product Quantity Unit of Measure | Sales Price Per Unit |
| --- | --- | --- | --- | --- |
| Hammer X Incentive | Partner A | Hammer X Drill | Discrete | US$1,000 |
| Hammer Y Incentive | Partner B | Hammer Y Drill | Discrete | $3,000 |

The manufacturer creates four special pricing terms benefits.

         
| Name | Rebate Partner Special Pricing Term | Minimum Quantity | Maximum Quantity | Effective Start Date | Effective End Date | Reference Price Per Unit | Discount | Discount By Percent | How the Reference Price Per Unit is Calculated |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Silver Price Tier | Hammer X Incentive | 21 | 30 | — | — | US$800 | — | — | $800 (equal to the Reference Price Per Unit) |
| Gold Price Tier | Hammer X Incentive | 31 | 40 | — | — | $675 | — | — | $675 (equal to the Reference Price Per Unit) |
| Intermediate Discount Tier | Hammer Y Incentive | — | — | January 1, 2023 | March 31, 2023 | — | 10 | True | $3,000-(0.10\*3000)= $2,700 |
| Ultimate Discount Tier | Hammer Y Incentive | — | — | April 1, 2023 | June 30, 2023 | — | 15 | True | $3,000-(0.15\*3000)=$2,550 |

- If Partner A sells 21–30 units of Hammer X Drills, they’re offered a reference price of $800 for each unit.
- If Partner A sells 31–40 units of Hammer X Drills, they’re offered a reference price of $675 for each unit.
- If Partner B sells Hammer Y Drills between January 1 and March 31, 2023, they’re offered a reference price of $2,700 for each unit.
- If Partner B sells Hammer Y Drills between April 1 and June 30, 2023, they’re offered a reference price of $2,500 for each unit.