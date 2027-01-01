---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 147e92e4bd08602f7d35f707e5baf66a073a09411265f0472845dc2060f664b2
title: Create a Root Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_product_model_root_product_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_root_product_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9a06662d68d36ce1fe1dd0f600f71bc2b939e98bd971a32044b841e16ddcc7a
description: Create a root product to organize multiple coverage and benefits products into a hierarchical structure. You can add child products beneath a bundled product. This helps you model your products in a way that is aligned with your business needs.
products:
  - Insurance
release: "264"
---
# Create a Root Product

Create a root product to organize multiple coverage and benefits products into a hierarchical structure. You can add child products beneath a bundled product. This helps you model your products in a way that is aligned with your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Expereince</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56301e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56301e71 ">To build a product model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56301e71 "><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_user_permissions_for_product_catalog_management.htm&amp;type=5&amp;language=en_US" target="_blank">Product Catalog Management</a></td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, enter Product Catalog in the Quick Find box, and then select **Product Catalog Management**.
2. Select Products and then click **New**.
3. Select Product and then click **Next**.
4. Enter the product details for Employee Benefits and save your changes.
    
    When entering product details, select the product type as Bundle and make sure you activate the product.

After creating the root product, the Structure tab for the Employee Benefits root products looks like this.![Employee Benefits Root Product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/product_model_1.png)