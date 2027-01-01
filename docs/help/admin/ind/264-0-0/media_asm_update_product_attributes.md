---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5efdf6f31b998f822d14535b71f98c0a92cc9a87d059c12bb48d750362b1603
title: Update Product Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_update_product_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_update_product_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 753e5e3faac51efcd15483fb20fa1a3cab26cdb3eec5487848c8f8c255431892
description: Associate the product with a price list, and create a price list for the One Time Cost and One Time Cost Total fields.
products:
  - Media
release: "264"
---
# Update Product Attributes

Associate the product with a price list, and create a price list for the One Time Cost and One Time Cost Total fields.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67374e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67374e53 ">To access Media Cloud advanced features</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67374e53 ">MediaCloudPlus Runtime</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Vlocity Product Console**.
2. Under Product Management, search for the product that you want to update.
3. Click the product, and go to **Attribute and Fields**.
4. Click the **Rate Type** attribute.
5. In Picklist, select the rate type, and set a value for the rate type picklist value.
6. Select **Active**, and save your changes.
7. [Associate the product with a price list](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_product_prices_in_asm.htm&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note Skip this step if you've already associated the product with a price list.
8. Under Pricing, select **Costs**, and create a price list for the One Time Charge and One Time Charge Total fields on the media planning grid..
9. Make sure that the price list is set to **Active**, and save your changes