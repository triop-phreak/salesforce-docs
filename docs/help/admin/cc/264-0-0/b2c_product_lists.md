---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c02a34a4a2fdc28b06c57826bbde51ade59fdd3f87b032690a2c6830538fc2f7
title: Product Lists for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_product_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_product_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 809de7e7fa1f5985ae446dcb6d92c5489fe3e4f150871d4510c6a7cbf96a6e8f
description: A product list shows the products for your site. Create multiple product lists and customize them to find the information that’s the most relevant to you. Product lists are shared across all users in your site. When you delete a product list, you delete the list for all users.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Product Lists for B2C Commerce

A product list shows the products for your site. Create multiple product lists and customize them to find the information that’s the most relevant to you. Product lists are shared across all users in your site. When you delete a product list, you delete the list for all users.

## Create or Clone a Product List

To preserve your column and filter configurations, create or clone a product list. If you don’t create or clone a product list, the default configuration appears the next time you view the list.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Product List**.
2. Click **List Actions** and then select **New** or **Clone**.
    
    New creates a product list with the default column and filter configurations. To duplicate the columns and filters that you added, select Clone.
    
    ![A product list with List Actions highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_product_list_actions.png)
3. Enter an ID and name.
4. Save your changes.

## Search for Products in a Product List

A B2C Commerce product list contains either all the products in your site or a filtered list of products. To search for a specific product, use the product ID or all or part of the product name, or search for multiple products at once using product IDs.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Product List**.
2. In the **Search** dropdown menu, select the type of search.
    
    To search for a single product, select **Name or ID**, and enter the name or ID.
    
    If you're searching by product name, make sure that you select the correct locale from the dropdown list. The search results show only the products in the selected locale. By default, the locale configured in your user profile is selected.
    
    To search for multiple products at once, select **List of IDs**, and enter up to 1,000 product IDs separated by spaces, commas, colons, semicolons, or line breaks. If your product IDs contain special characters, separate the product IDs by line breaks.

## Delete a Product List

When you delete a product list, users can no longer access it. You can’t delete the default product list.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Product List**.
2. Select the product list that you want to delete.
3. Click **List Actions** and select **Delete**.

## Organize Product List Columns

Add, remove, and reorder columns in a product list. To save the column configurations, clone the product list.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Product List**.
2. Select the product list.
3. Click **List Actions** and select **Manage Columns**.
    
    ![A product list with List Actions highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_product_list_actions.png)
4. Make your changes, and save.

## Add or Remove Product List Filters

Add and remove filters in the product list. To save the filter configurations, clone the product list.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Product List**.
2. Select the product list.
3. To add a filter, click the filter icon and select **Add Filter**.
    1. Select the filters that you want to use.
    2. Save your changes.
    3. Click **Apply**.
4. To remove a filter from the product list:
    1. Click the filter icon and select either **Remove Filter** to remove one filter or **Remove All** to remove all filters.
    2. Click **Apply**.

## Perform Bulk Actions on a Product List

Copy or delete multiple products at a time.

1. In Business Manager, click App Launcher, and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Product List**.
2. Select the products that you want to copy or delete.
    
    Copy up to 1,000 products and delete up to 200 products at a time. Deleted products can't be restored.
3. From the quick actions menu, select the bulk action.
    
    To monitor the status, go to **Products and Catalogs** | **Batch Processes for Products and Catalogs**.

## Export Products from a Product List

Export product data from a product list to a CSV or XML file, or both. You can export search results, an entire catalog, or up to 1,000 selected products.

1. In Business Manager, click App Launcher, and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Product List**.
2. (Optional) Use filters to narrow the product list.
3. Click **Export**.
4. Select the export scope.
    
    The amount of time needed to export depends on the size of the catalog and the applied filters.
5. To check the status, go to **Products and Catalogs** | **Import & Export Products and Catalogs**.
    
    If the export includes products from multiple catalogs, B2C Commerce creates a separate export job for each catalog.