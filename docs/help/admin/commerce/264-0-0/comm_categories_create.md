---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73635908480f44f703105f9a6db69d634bf858658f70bef63f35bbd1deb2810a
title: Create Product Categories and Subcategories in a B2B Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_categories_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_categories_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b1d4dc3d244e81044ec79246040989dabb14c33374a2eec7336ae8bdbe4e2e5
description: Organize products into categories and subcategories to enhance product discoverability. Providing a structure improves search and navigation, making it easier for customers to find what they’re looking for.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create Product Categories and Subcategories in a B2B Commerce Store

Organize products into categories and subcategories to enhance product discoverability. Providing a structure improves search and navigation, making it easier for customers to find what they’re looking for.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

For information about designing a category structure, see [Plan Your Category Structure](https://help.salesforce.com/s/articleView?id=commerce.comm_categories_structure.htm&release=264.0.0&type=5 "Categories make products easier to discover in searches and through navigation. Build a category structure that shows product relationships and makes products easier to find. When you create a store, a default catalog with one Products category is assigned to the store.").

1. In the navigation sidebar, select a store from the Store dropdown.
2. Select **Merchandising** | **Categories**.
3. Click **New**.
4. Enter a name for the category and an optional description.
5. If you want this category to appear in a menu, select **Show In Menu**.
    
    Category changes don’t take effect until you rebuild your search index. If you don't select **Show In Menu**, component visibility rules that use **Search Results Category Name** don't match the category, even when the category page is available from a direct link.
6. If you’re creating a subcategory, search for and select its parent category.
7. Assign a sort order to the category or subcategory.
    
    The sort order determines the order in which a category or subcategory appears on the navigation menu and in filters. Let's say you have three categories, Paint, Brushes, and Accessories, and you assign them 1, 2, and 3, respectively. Across the Multilevel Navigation Menu, Paint is listed first, Brushes second, and Accessories third. On results pages, the same order is used for results filters.
8. Enter a code to identify the category.
9. To assign products to the category, click **Assign**, select the products, and then click **Next**.
10. Click **Save**, or click **Save & New** to continue creating categories.

To add a bestseller category in the Search Input component, enter the corresponding category ID. You can find the category ID in the URL of the category record page between “CategoryPage” and “View.”

#### See Also

- [Update the Commerce Search Index](https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&type=5&language=en_US)