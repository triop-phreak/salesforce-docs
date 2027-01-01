---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95b5f238c4726feee5af9cdef57d12c0d4735b0262ac318423730c1b2007ecbe
title: Prepare a Product for Term-Based Selling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_term_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_term_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd3b6a67837290536afbc7d30f7bcab26ee499f641a86cf0853fb220c6f5c8bb
description: Prepare a product so that you can sell it for a fixed term. Create the product and set it up for term-based selling. Set the product family, assign a category and price book, select a term-defined product selling model, and add the product to a catalog.
products:
  - Media
release: "264"
---
# Prepare a Product for Term-Based Selling

Prepare a product so that you can sell it for a fixed term. Create the product and set it up for term-based selling. Set the product family, assign a category and price book, select a term-defined product selling model, and add the product to a catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85771e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85771e38 ">To set up product for term-based selling:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85771e38 ">Media Cloud Designer</td>

          </tr>
        </tbody>
      </table>

Before setting up the product, make sure that you:

- Add the Subscription Services to the Product Family picklist field in the Product Object. For information, see [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US).
- Set up term-based product selling models for your products. For information, see [Manage Product Selling Model in Revenue Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_selling_model.htm&type=5&language=en_US).

1. From the App Launcher, find and select **Products**.
2. On the product list page, click **New**.
3. Enter the product details. For Product Family, select **Subscription Services**.
4. On the Related tab, under Categories, create a category, such as Subscription, and click **Assign**.
    
    You can also assign an existing category to your product.
5. Assign a price book to the product.
6. On the Related tab, next to **Product Selling Model Option**, click **New**. Select the product selling model and the product, and save your changes.
7. Add the product to a catalog. For information, see [Create Catalogs and Categories for Ad Products and Services.](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_products_create_category.htm&type=5&language=en_US)