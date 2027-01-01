---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7de3d2576a47d341edce660ecdac80e778be7ff9653b265650536c3ba806bbd
title: Create Product Component Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_product_model_pcg_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_pcg_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6ea2c830ce50581f631446f0ded712876674a508527de466e658b651e47984a
description: Create a product component group to organize product components and make it easier to configure coverages.
products:
  - Insurance
release: "264"
---
# Create Product Component Group

Create a product component group to organize product components and make it easier to configure coverages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Expereince</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d256094e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d256094e71 ">To build a product model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d256094e71 "><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_user_permissions_for_product_catalog_management.htm&amp;type=5&amp;language=en_US" target="_blank">Product Catalog Management</a></td>

          </tr>
        </tbody>
      </table>

1. On the Details tab of the product record page, click New on the Product Component Group related list.
2. Enter the Product Component Group information for Coverages and save your changes.
    
    When entering product component group details, specify the sequence to define the order of the product component groups on the Product Structure page. For example, specify 1 to show Coverages as the first item under Employee Benefits.

At this stage, the Structure tab of the Product record page looks like this.![Coverages Product Component Group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/product_model_2.png)