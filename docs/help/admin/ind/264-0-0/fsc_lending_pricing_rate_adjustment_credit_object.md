---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99aa1b57f3aa24275621dc1fc688c3dd65b82a6dc2ed7760488a8424cb2c5f70
title: Create Rate Adjustment By Credit Score Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_pricing_rate_adjustment_credit_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_rate_adjustment_credit_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36b65b6c81ce58176cb7ea6bbc1b98baf8aaff651dcde06fd735daeeb9a13c85
description: Create a Rate Adjustment By Credit Score custom object that represents the adjustments to list rates based on the client’s credit score.
products:
  - Financial Services
release: "264"
---
# Create Rate Adjustment By Credit Score Object

Create a Rate Adjustment By Credit Score custom object that represents the adjustments to list rates based on the client’s credit score.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d283281e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d283281e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d283281e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d283281e69 ">To create, read, update, and delete all design time pricing objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d283281e69 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d283281e69 ">To grant read access for all run-time pricing features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d283281e69 ">Salesforce Pricing Run Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d283281e69 ">To use Salesforce Pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d283281e69 ">Salesforce Pricing preference</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d283281e69 ">To use Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d283281e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d283281e69 ">To run Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d283281e69 ">Rule Engine User</td>

          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. Click **Create**, and then select **Custom Object**.
3. Enter Rate Adjustment By Credit Score as the label.
4. Enter Label Rate Adjustment By Credit Scores as the plural label.
5. Save your changes.
6. Click **Fields & Relationships**, and create the custom fields based on the chart.
    
      
    | Field Label | Field Name | Data Type |
    | --- | --- | --- |
    | Created By | CreatedById | Lookup (User) |
    | Last Modified By | LastModifiedById | Lookup (User) |
    | Lower Bound | LowerBound\_\_c | Number( 3, 0) |
    | Owner | OwnerId | Lookup (User, Group) |
    | Product | Product\_\_c | Lookup (Product) |
    | Rate Adjustment By Credit Score Name | Name | Auto Number |
    | Tier Type | TierType\_\_c | Picklist |
    | Tier Value | TierValue\_\_c | Number (16, 2) |
    | Upper Bound | UpperBound\_\_c | Number( 3, 0) |

#### See Also

- [_Salesforce Help_: Create a Custom Object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_parent.htm&type=5&language=en_US)