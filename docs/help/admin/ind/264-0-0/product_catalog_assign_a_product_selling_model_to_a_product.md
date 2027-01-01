---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db9f2f2d0c9924decf18aca44edb456d450035a57fc0c51a46a59ce9211796ad
title: Assign a Product Selling Model to a Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_assign_a_product_selling_model_to_a_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_a_product_selling_model_to_a_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd0fd72a469b4695d7dd09a1397ec944eb96b8402118d3dc77d0e8d31b88819c
description: After you create a product selling model, assign it to your products.
products:
  - Revenue Cloud
release: "264"
---
# Assign a Product Selling Model to a Product

After you create a product selling model, assign it to your products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d157483e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157483e38 ">To assign product selling models to product:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157483e38 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app’s home page, click **Products.**
2. On the Products list view page, click a product and navigate to the product’s related list.
3. In the Product Selling Model Options section, click **New**.
4. In the New Product Selling Model Option window, specify these properties:
    1. Search and select a product selling model for this product.
    2. If the product selling model is term-defined or evergreen, search and select a proration policy.
        
        A proration policy indicates whether a customer can start a subscription partway through the pricing period and pay only for the time that they’ve subscribed for, rather than for the entire period. It also indicates whether any leftover amount from pricing term calculations is added to the beginning or to the end of the subscription.
5. You can optionally make this product selling model the default selling model for the product, by selecting **Default**.
6. Save your changes.