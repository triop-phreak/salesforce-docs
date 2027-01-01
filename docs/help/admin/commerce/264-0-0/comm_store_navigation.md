---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49afc9675034719537d4a2d5ff9bb7954cf28e15f5fb08d1c5de80c00f577082
title: Configure Default Store Navigation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_store_navigation.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_store_navigation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6f37b2ef1c6b5b3da46dea63ba9991c2fb6c73d1b655dd936f9270c72c5d38a
description: Use Experience Builder to set up the default navigation of your B2B store to use product categories. Customers use the categories to navigate the store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure Default Store Navigation

Use Experience Builder to set up the default navigation of your B2B store to use product categories. Customers use the categories to navigate the store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before a category can be included in store navigation, you mark it for inclusion in a menu. To select the categories to include, see [Create Categories and Subcategories](https://help.salesforce.com/s/articleView?id=commerce.comm_categories_create.htm&release=264.0.0&type=5 "Organize products into categories and subcategories to enhance product discoverability. Providing a structure improves search and navigation, making it easier for customers to find what they’re looking for."). Then update your search index for the changes to take effect.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Website Design**, and then click **Experience Builder**.
3. In Experience Builder, click the gear icon and select **Settings** | **Navigation**.
4. From the Default Navigation dropdown, select **Edit**.
5. Make sure that **Storefront Categories** is listed under the menu structure. If not, follow these steps to set up the store to use categories in the default navigation.
    1. Click **Add Menu Item**.
    2. From the Type dropdown, select **Data Source**.
    3. From the Data Source dropdown, select **Storefront Categories**.
    4. Select **Publicly available**.
6. (Optional) Add links to other pages in your storefront to the default navigation, in addition to the category links. For example, if you have a content page that describes your products or your company’s initiatives, you can add a link to that page. The page link is displayed beside the category links.
    1. Click **Add Menu Item**.
    2. Enter a name for the menu item.
    3. From the Type dropdown, select **Site Page**.
    4. From the Data Source dropdown, select the page that you want to link to.
    5. Select **Publicly available**.
7. Click **Save Menu**.

For a B2B store, if you want buyers and guest users to see only categories that have entitled products, contact Salesforce customer support to enable this functionality. To view a category or its descendent categories, the buyer or guest user must have entitlement to at least one product within the category. If a buyer has a direct link to a category that isn’t entitled, the category still appears but doesn’t show any products.

#### See Also

- [Update the Commerce Search Index](https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&release=264.0.0&type=5 "Update your search index so that changes to your products appear on your search and category pages. You can manually update the index or turn on automatic system updates.")