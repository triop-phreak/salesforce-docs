---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e96e76e95a0143ce90c136d515a6c42c70dd115276aaf98df1e4f783f9cca0b
title: Create a Special Pricing Term
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_special_pricing_term.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_special_pricing_term.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 313b8a6b2acbef10cabd2dc8639ec8648ade8c2babfa12ab81ce25d115c88105
description: Rebate program managers can create special pricing terms to compensate partners when partners sell competitively priced products to end-customers. Define the products and program members that are eligible for special pricing terms. Specify the maximum quantity of a product that’s eligible for the special pricing term. Specify either the reference price per unit or the discount and discount by percent values for a special pricing term.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create a Special Pricing Term

Rebate program managers can create special pricing terms to compensate partners when partners sell competitively priced products to end-customers. Define the products and program members that are eligible for special pricing terms. Specify the maximum quantity of a product that’s eligible for the special pricing term. Specify either the reference price per unit or the discount and discount by percent values for a special pricing term.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Ship and Debit Process Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7818e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7818e63 ">To create a Ship and Debit Program</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7818e63 ">Ship and Debit Process Management Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rebate Partner Special Pricing Terms**.
2. Click **New**.
3. Provide values for these fields.
    
    | Field | Description |
    | --- | --- |
    | Name | Name of the special pricing term. |
    | Rebate Program Member | The rebate program member related to the special pricing term. |
    | Validity Duration | The type of measure for the validity duration. |
    | Validity Duration Type | Duration for which the inventory is eligible for ship and debit. |
    | Product | The product that the special pricing term is defined for. |
    | Product Quantity | The maximum quantity of a product that’s eligible for the special pricing term. |
    | Product Unit Quantity of Measure | The unit of measure associated with the product quantity. |
    | Sale Price Per Unit | The actual price of each unit of the product that’s sold to the partner by the manufacturer. |
    | Reference Price Per Unit | The price of a product unit applied as part of a special pricing term. |
    | Discount | The discount applied as a part of the special pricing term. |
    | Discount By Percent | Indicates whether the discount is given by percentage (true) or amount (false). |
    | Price Type | The price type at which the product is sold. For example, list price and contract price. |
    | Status | Status of the special pricing term. |
4. Save your changes.