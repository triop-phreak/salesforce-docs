---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 712775c5e31e1d12d6ae0b5cc74cad25821e3b2c6032fc3431cf8c58ebd5dc4c
title: Add the Coverage Specifications to the Product Component Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_product_model_coverage_specification_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_coverage_specification_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 748659495dd182a1d5711991090b7425672e53f265728a2fd71e3fb38bdf67c6
description: Add the child components, which are coverage specifications, to a product component group so that the associated products are grouped together.
products:
  - Insurance
release: "264"
---
# Add the Coverage Specifications to the Product Component Group

Add the child components, which are coverage specifications, to a product component group so that the associated products are grouped together.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Expereince</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d283678e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d283678e71 ">To build a product model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d283678e71 "><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_user_permissions_for_product_catalog_management.htm&amp;type=5&amp;language=en_US" target="_blank">Product Catalog Management</a></td>

          </tr>
        </tbody>
      </table>

1. Go to the **Related** tab of Coverages Product Component Group and click **Add Products** in the Child Components related list.
2. In the Add components to Employee Benefits window, select **Medical**, **Dental**, and **Vision**, and then click **Next**.
3. Enter the sequence for Medical, Dental, and Vision products in the order you want them to appear in the product structure, and save your changes.![Sequence for Coverage Specifications](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/product_model_3.png)

After adding coverage specifications, the Structure tab of the Employee Benefits Product record page looks like this.![Coverage Specifications](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/product_model_4.png)