---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2510250599d9b4423ea9f5489b46300d1de4d5f03c4430a76b1433a154308ac
title: Prepare Your B2B Store Catalog with Product Readiness
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_prepare_catalog_product_readiness.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_prepare_catalog_product_readiness.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4db3b5f1b00022382f97784dabb7e42fd0c95035910fc0d8aaeb677248f8200
description: Before activating your catalog, run Product Readiness. After checking all products in the catalog against the default rule set, Product Readiness displays which products still need some attention.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Prepare Your B2B Store Catalog with Product Readiness

Before activating your catalog, run Product Readiness. After checking all products in the catalog against the default rule set, Product Readiness displays which products still need some attention.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Merchandising** | **Products**.
3. Ensure the Score column appears in the list view.
    1. Click the gear icon, and select **Select Columns to Display**.
    2. Use the arrows to move the Score column from Available Columns to Selected Columns.
    3. Click **Save**.
4. To address a product that doesn’t fit the criteria of ready, click the circle in the Score column.
    
    The Readiness Details panel opens.
5. Go to the product’s page to address the missing criteria for each product.
6. After you update your products to meet the criteria of ready, they can be activated.
7. To activate ready products in bulk, filter the list view to show only products with the Active column equal to false. Select the check box for all products with a check mark in the Score column and click **Activate**.
8. Click **Done**.

#### See Also

- [Product Readiness](https://help.salesforce.com/s/articleView?id=commerce.comm_product_readiness.htm&release=264.0.0&type=5 "Improve your customers’ shopping experience with a comprehensive, consistent level of detail for all products on your B2B storefront. Use Product Readiness to find any products that are missing important elements that can make the product difficult for a customer to understand and purchase. Ensure that all the products in a catalog are storefront ready before you set the catalog to live.")
- [Custom Rules for Product Readiness](https://developer.salesforce.com/docs/atlas.en-us.b2b_b2c_comm_dev.meta/b2b_b2c_comm_dev/b2b_b2c_comm_custom_readiness_rules.htm)
- [Create a Catalog and Assign It to a Store](https://help.salesforce.com/s/articleView?id=commerce.comm_catalog_create_assign.htm&release=264.0.0&type=5 "Before you can make products available to buyers and shoppers, your B2B Commerce store must have a catalog. A catalog is the entire collection of products that you offer through your store. When you create a store, a default catalog is assigned to the store. You can use the default catalog or assign a different catalog to the store. You can assign a catalog to more than one store, but a store can have only one catalog at a time.")