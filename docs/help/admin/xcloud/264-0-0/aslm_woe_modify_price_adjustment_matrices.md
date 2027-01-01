---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 033d20abe49c2c360fac08d0f8ec1d6a9bae57d8d3abbb50b3c3b69f046d560a
title: Modify Price Adjustment Matrices for Work Order Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_woe_modify_price_adjustment_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_modify_price_adjustment_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d38f55bdaaf46b1f784869ad49edbd9eb2b85cad213b55465470a189acb27a0a
description: Use Price adjustment matrices to define the different discounts that you apply to a product.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Modify Price Adjustment Matrices for Work Order Estimation

Use Price adjustment matrices to define the different discounts that you apply to a product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4910e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e70 ">To set up Salesforce Pricing</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e70 ">Salesforce Pricing admin AND Salesforce Pricing Manager AND Salesforce Pricing Design
              Time User</td>

          </tr>
        </tbody>
      </table>

For each lookup table that you created, modify the price adjustment matrices

1. From Setup, in the Quick Find box, enter Salesforce Pricing, and then select **Pricing Recipes**.
2. On the Pricing Recipes page, click the pricing recipe that you created.
3. On the Price Adjustment Matrix tab, click **Modify**.
4. Add and configure these lookup tables.
    
      
    | Lookup Table Name | Type | Pricing Component Type |
    | --- | --- | --- |
    | Asset Warranty Labor Coverage Entries | DecisionTable | Custom Discount |
    | Asset Warranty Parts Coverage Entries | DecisionTable | Custom Discount |
    | Warranty Term Labor Coverage Entries | DecisionTable | Custom Discount |
    | Warranty Term Parts Coverage Entries | DecisionTable | Custom Discount |
    | Service Contract Coverage Entries | DecisionTable | Custom Discount |
    | IFS Pricebook Entries | DecisionTable | List Price |
5. Click **Save**.