---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7881e894bdcb54c2855a5288d5176e9f34ea61d4c765c94ec4a90c91b77fe87a
title: Add Products to Categories in a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_categories_assign_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_categories_assign_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10618b266e2c0ce12c2f7fc985df0a51c39574dec912de6ff4ca474a313399a5
description: To make a product available in a B2B Commerce store, add it to a category. The maximum number of products in a category is 1.8 million. You can add products from either the Category workspace or the Product workspace.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Add Products to Categories in a B2B Store

To make a product available in a B2B Commerce store, add it to a category. The maximum number of products in a category is 1.8 million. You can add products from either the Category workspace or the Product workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

#### See Also

- [Commerce Workspace Considerations](https://help.salesforce.com/s/articleView?id=commerce.comm_workspace_consideratons.htm&release=264.0.0&type=5 "Commerce workspaces are dedicated to specific merchandising jobs to help with the setup and ongoing management of your B2B store. The Commerce workspace list view functions a little differently from the standard Salesforce list view. Each workspace functions specifically for the type of data it’s meant to manage, but you can accomplish some common tasks across workspaces.")

## Add Products to a Category from the Category Workspace

1. In the navigation sidebar, select a store from the Store dropdown.
2. Select **Merchandising** | **Categories**.
3. Select a category from the list.
4. On the category record page, click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/1cb2c_edit_action_arrow.png) next to Products and select **Assign Products**.
5. Select the products that you want to add to the category, and click **Next**.
    
    At a time, you can add up to 200 products to a category.
6. On the Edit Products page, you can remove or replace products.
7. Click **Save**.

Under Products, you can see the products assigned to the category.

## Add Products to a Category from the Product Workspace

1. In the navigation sidebar, select a store from the Store dropdown.
2. Select **Merchandising** | **Products**.
3. Select the products that you want to add to the category.
4. From the Bulk Actions dropdown menu, click **Add to Category**.
5. Select a category, and click **Save**.