---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a1b1228e5de102900c8fa5007375b345d55407d5466d43c2061d76418c12c32
title: Create Ad Products and Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_products_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_products_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6fb15f4f0bab7af293e095155c1c0e7ec409eca93e064a8bcfb49f3f8f90ed5
description: A publisher's ad products and services, which they offer advertisers and agencies are represented as products in Salesforce. For example, an ad product such as skyscraper and services such as production management are both represented as simple products. For bouquet offerings that consist of multiple as products such as a video offering that consist of pre-roll and post-roll are represented as product bundles.
products:
  - Media
release: "264"
---
# Create Ad Products and Services

A publisher's ad products and services, which they offer advertisers and agencies are represented as products in Salesforce. For example, an ad product such as skyscraper and services such as production management are both represented as simple products. For bouquet offerings that consist of multiple as products such as a video offering that consist of pre-roll and post-roll are represented as product bundles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19968e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19968e60 ">To create products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19968e60 ">Product Catalog Management Designer permission set</td>

          </tr>
        </tbody>
      </table>

Each product or service that a publisher offers can have a different selling model. Ensure that you've added the selling models for your company's products and services. See [Create a Product Selling Model](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_selling_model.htm&language=en_US).

Before you create products, understand how your configuration choices impact the way in which media planners and sales reps can configure ad placements in media plans:

 
| Business Requirement | Configuration |
| --- | --- |
| Media planners and sales reps can't edit the attributes of a bundle's child ad products. | Select Not Allowed for the Configure During Sale field in the product. |
| Media planners and sales reps can't sell services such as Production Management without their related as product. | Select Sell only with other products in the product. |
| Media planners and sales reps can't add ad products to a bundle while configuring a media plan. | Select Not Allowed for the Configure During Sale field in the product. |

1. Create simple products.
    
    You can create simple products for ad products such as Pre-roll Video and Post-roll Video.
    
    If you are creating simple products to represent ad products in Salesforce, ensure that you select Digital as the product family.
    
    See [Create Simple Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_simple_products.htm&language=en_US).
2. Create bundled products.
    
    You can create a bundled product that combines ad products such as pre-roll video with their related services such as creative design and production management.
    
    If you are creating bundled products to represent a bouquet offering of ad products in Salesforce, ensure that you select Digital as the product family.
    
    Advertising Sales Management supports a bundled product with a two-level hierarchy. For example, a parent bundle for videos can have a child bundle for pre-roll, mid-roll, and post-roll videos, and the child bundles can include products such as 10-second video and 15-second video.
    
    A bundled product can consist of up to 50 child products. If a bundled product includes child bundles, the total number of child products in both the child bundles and the parent bundle combined must not exceed 50.
    
    See [Create Bundled Products in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_bundled_products.htm&language=en_US) and [Creation of a Bundled Product Structure](https://help.salesforce.com/s/articleView?id=ind.product_catalog_creation_of_a_bundled_product_structure.htm&language=en_US).
3. Assign a selling model to simple and bundled products.
    
    See [Assign a Product Selling Model to a Product](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_selling_model.htm&language=en_US).