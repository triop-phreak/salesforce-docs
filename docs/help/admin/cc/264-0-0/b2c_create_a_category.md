---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dfc1bac9ddc451cabc7a7584afb9bc6b0e3ab8a990ac041559d970a3d2baca6
title: Create a Category or Subcategory for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_a_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d66a65dfc5234fa831b257990bd1b6b6db86c60d826661d712e1c4837e27eda
description: Create a category or subcategory in Business Manager to organize products for your B2C Commerce storefront. A subcategory nests under an existing category, so you can build multiple layers.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Category or Subcategory for B2C Commerce

Create a category or subcategory in Business Manager to organize products for your B2C Commerce storefront. A subcategory nests under an existing category, so you can build multiple layers.

1. Click App Launcher ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Catalogs**.
2. Open the location where you want to add the category.
    - To create a top-level category, click the catalog where you want to add the category.
    - To create a subcategory, click the existing category where you want to nest it.
3. On the Categories page, click **New**.
4. Enter a unique **Category ID** and a **Name**. To enter the name and description in another language, select the language in **Select Language** before you enter them. Changing the language later reloads the page and discards the entries on the form.
    
    Depending on your category settings, the category name can show in your storefront. Depending on your URL rules, the Category ID can appear in the URL.
5. To have the category show in your storefront, select **Online**.
6. (Optional) Enter a brief description of the category.
    
    In a localized catalog, this field is labeled **Keywords**.
7. Click **Apply**.
8. To edit a category, click the category you want to edit. Make your changes and click **Apply**.

To show the category in the storefront menu navigation, assign available products to the category. Then select the Show in Menu Navigation checkbox on the **Category Attributes** tab.

#### See Also

- [Categories for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_categories.htm&release=264.0.0&type=5 "Create and organize categories and subcategories to group products in your catalog and on your storefront. Design your categories so that customers can find products quickly and you can manage products in Business Manager. For example, an outdoors outfitter site uses Boots, Climbing Gear, and Outerwear categories to organize products on their storefront.")