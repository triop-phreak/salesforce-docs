---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aac13599527be11e7d318584ffabf100230414a770bac23b9c1a24e9b2e0d262
title: Define the Pricing Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_default_pricing_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_default_pricing_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 532baf10b456dfef18564cce88c0077a26bbb2257a27e792be6f721fc51f52c9
description: Pricing procedures use preconfigured pricing policies to calculate discounts and the final net price for your products. To perform pricing calculations, you must add pricing elements and call the appropriate lookup tables.
products:
  - Insurance
release: "264"
---
# Define the Pricing Procedure

Pricing procedures use preconfigured pricing policies to calculate discounts and the final net price for your products. To perform pricing calculations, you must add pricing elements and call the appropriate lookup tables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Salesforce Pricing is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d290393e45">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d290393e45 ">To create, update, and delete pricing procedures:</td>
          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d290393e45 ">Salesforce Pricing Design Time User</td>
        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d290393e45 ">To use pricing procedures:</td>
          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d290393e45 ">Salesforce Pricing Run Time User</td>
        </tr>
      </tbody>
    </table>

- **[Assign a Pricing Procedure to a Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_pricing_procedure_for_product.htm&release=264.0.0&type=5)**  
    To provide a default pricing procedure at the quote level, or to create discounts or policies that apply across products, assign a pricing procedure to a quote.
- **[Assign a Pricing Procedure to a Product](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_pricing_procedure_for_quote.htm&release=264.0.0&type=5)**  
    To provide your customers with the most precise pricing experience, specify the pricing procedure that you want to use at the product level.
- **[Copy Data Between Context Nodes in a Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_inter_node_data_copy.htm&release=264.0.0&type=5)**  
    In a pricing procedure, add the Inter Node Data Copy element to copy numeric or text data from one context node to another. Copy data up and down the hierarchy, and use the copied data in formulas or to look up information from Decision Tables to streamline complex pricing calculations.

#### See Also

- [Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_procedures.htm&type=5&language=en_US)