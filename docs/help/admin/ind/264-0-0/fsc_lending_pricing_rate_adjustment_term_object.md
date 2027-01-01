---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 176eb72f1d3c4aeeba19b659a8e6ac893ea77815096b28fd0e19873dc71e1ed6
title: Create Rate Adjustment By Term Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_pricing_rate_adjustment_term_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_rate_adjustment_term_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab0dfca76379e41882ad59f98bdc8e2e55b08f8ef08fd00bcd0dd45c151a7788
description: Create a Rate Adjustment By Term custom object that represents the adjustments to list rates based on the loan term.
products:
  - Financial Services
release: "264"
---
# Create Rate Adjustment By Term Object

Create a Rate Adjustment By Term custom object that represents the adjustments to list rates based on the loan term.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d280392e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d280392e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d280392e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d280392e69 ">To create, read, update, and delete all design time pricing objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d280392e69 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d280392e69 ">To grant read access for all run-time pricing features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d280392e69 ">Salesforce Pricing Run Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d280392e69 ">To use Salesforce Pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d280392e69 ">Salesforce Pricing preference</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d280392e69 ">To use Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d280392e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d280392e69 ">To run Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d280392e69 ">Rule Engine User</td>

          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. Click **Create**, and then select **Custom Object**.
3. Enter Rate Adjustment By Term as the label.
4. Enter Rate Adjustment By Terms as the plural label.
5. Save your changes.
6. Click **Fields & Relationships**, and create the custom fields based on the chart.
    
      
    | Field Label | Field Name | Data Type |
    | --- | --- | --- |
    | Created By | CreatedById | Lookup(User) |
    | Last Modified By | LastModifiedById | Lookup(User) |
    | Owner | OwnerId | Lookup(User, Group) |
    | Product | Product\_\_c | Lookup(Product) |
    | Rate Adjustment Name | Name | Auto Number |
    | Term | Term\_\_c | Number(4, 0) |
    | Tier Type | TierType\_\_c | Picklist |
    | Tier Value | TierValue\_\_c | Number(16, 2) |

#### See Also

- [_Salesforce Help_: Create a Custom Object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_parent.htm&type=5&language=en_US)