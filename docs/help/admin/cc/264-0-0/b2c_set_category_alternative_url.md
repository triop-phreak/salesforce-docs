---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 781647aefa29d8dde0e1baeac4c05b80b36bda73189f0362650375d177bf6601
title: Set a Category Alternative URL for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_set_category_alternative_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_set_category_alternative_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 124bff80d1385bcf8e0f0b0331ae852181e44bbc6577ddff111551017e35bf6d
description: Point a category's storefront navigation link to another URL, such as a category that you already merchandised. For example, send shoppers from What's Trending > Women's Dresses to the merchandised Women's Dresses category.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set a Category Alternative URL for B2C Commerce

Point a category's storefront navigation link to another URL, such as a category that you already merchandised. For example, send shoppers from What's Trending > Women's Dresses to the merchandised Women's Dresses category.

Your site must define the Alternative URL custom attribute on the Category system object, as the Storefront Reference Architecture (SFRA) does.

1. Click App Launcher ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Catalogs**.
2. Select the catalog, and click **Edit** next to the category.
3. On the **Category Attributes** tab, enter a URL in **Alternative URL**.
    
    Enter a full URL, or use $url() notation to link to a storefront page. For example: `$url('Search-Show','cgid','womens-Dresses')$`
4. Click **Apply**.
    
    An alternative URL isn't a redirect. Shoppers see the alternative URL when they hover over the navigation link.

#### See Also

- [Categories for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_categories.htm&release=264.0.0&type=5 "Create and organize categories and subcategories to group products in your catalog and on your storefront. Design your categories so that customers can find products quickly and you can manage products in Business Manager. For example, an outdoors outfitter site uses Boots, Climbing Gear, and Outerwear categories to organize products on their storefront.")