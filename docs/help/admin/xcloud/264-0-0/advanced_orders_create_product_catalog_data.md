---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5c22e16a1e1af0529ce8b8666ebb768b996beab46c244582e29e2c077d42474
title: Create Product and Catalog Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_create_product_catalog_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_product_catalog_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01db79e3b1368b639f06e9a161f9ecdee7b255b642439ba0781f0f3c9f2aaffb
description: Create the foundational catalog items in sequence to satisfy engine entity dependencies.
release: "264"
---
# Create Product and Catalog Data

Create the foundational catalog items in sequence to satisfy engine entity dependencies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
          </td>

        </tr>
      </tbody>
    </table>

Before you set up product catalogs, create products and configure [Product Discovery setup](https://help.salesforce.com/s/articleView?id=ind.qocal_product_discovery_setup.htm&type=5&language=en_US).

Create the foundational catalog items in this sequence so that each item is available for the steps that follow.

- **[Create a Product Catalog](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_a_product_catalog.htm&release=264.0.0&type=5)**  
    Create a product catalog to organize the products that telesales reps can order.
- **[Create Product Categories and Assign Products](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_product_categories_assign_products.htm&release=264.0.0&type=5)**  
    Organize a catalog's products into categories, and assign products to each category.
- **[Create Product Category Product](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_product_category_product.htm&release=264.0.0&type=5)**  
    Create junction records linking Product2 to ProductCategory.