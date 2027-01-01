---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bb3a8e3cb7b0ae9e4b9602136dc735741a21b617414ecdef6b5631d36d4fc0b
title: Create Product Component Groups for Medical Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_product_model_pcg_medical.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_pcg_medical.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f6fb985e9cf33a5168145e02a94347bdcce342afb042d80df32108e6903d2cb
description: Create functional structures to organize benefits for Medical products under specific groups using the product component groups.
products:
  - Insurance
release: "264"
---
# Create Product Component Groups for Medical Product

Create functional structures to organize benefits for Medical products under specific groups using the product component groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Expereince</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d313783e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d313783e71 ">To build a product model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d313783e71 "><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_user_permissions_for_product_catalog_management.htm&amp;type=5&amp;language=en_US" target="_blank">Product Catalog Management</a></td>

          </tr>
        </tbody>
      </table>

In this procedure, we look at how to create product component groups for Medical. Use this procedure to create product component groups for all other benefits as well, such as dental and vision products.

1. On the Details tab of the Medical product record page, click **New** in the Product Component Group.
2. Enter the product component group information and save your changes. For example, General Plan Information.
3. Repeat the previous steps to create Outpatient Services, Chiropractic Services, and Prescription Drugs product component groups under the Medical product.

At this stage, the Structure tab of the Employee Benefits Product record page shows the product component groups that you created for benefits.![Product Component Groups](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/product_model_pb_5%20copy.png)