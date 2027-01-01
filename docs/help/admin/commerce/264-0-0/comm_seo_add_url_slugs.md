---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e709ff111b8f99898803188e773ffdbae4cd4767950d3234ce747edec55feb5e
title: Add URL Slugs to B2B Commerce Store Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_seo_add_url_slugs.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_seo_add_url_slugs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a500277a3579f274858fe1010fe66f59274a412d794c72fe8c5069d90f561232
description: You can add a URL slug directly on a Product or Category record, or bulk update Products and Categories with a CSV file import. To use URL slugs, first configure languages and localizations for your store. You can only add one URL slug for each language. When you enable URL slugs, default URLs for product and category pages are updated. For example, product pages use the base URL /product/:urlName.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Add URL Slugs to B2B Commerce Store Pages

You can add a URL slug directly on a Product or Category record, or bulk update Products and Categories with a CSV file import. To use URL slugs, first configure languages and localizations for your store. You can only add one URL slug for each language. When you enable URL slugs, default URLs for product and category pages are updated. For example, product pages use the base URL `/product/:urlName`.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) at the top of the page, and then select **Setup**.
2. In the Quick Find box, enter Digital Experiences, and then select **All Sites**.
3. For an active LWR site, click **Workspaces**. URL slugs aren't available for stores created with the Aura template.
4. From the Experience Workspace, go to **Administration** | **Preferences** and select **Use SEO-friendly URLs on this site**. Publish your site to apply changes. You can't disable this setting after enabling it.
5. To bulk import slugs for Products, upload a CSV file including the column name Slug \[language code\]. Use a language code that’s active in your org, site, and store. For example Slug en\_US. For more information, see [CSV File Format for Importing Commerce Data](https://help.salesforce.com/s/articleView?id=commerce.comm_prod_import_csv.htm&release=264.0.0&type=5 "You can import product data into B2B Commerce by creating a CSV file. Specify column headings for Product, Category, and Price Book information. Each row in the file represents a unique product and its variations.").
6. To bulk import slugs for Categories, perform a category import with a CSV file including the column name Slug \[language code\]. For more information, see [CSV File Format for Importing Category Data for a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_seo_category_urls.htm&release=264.0.0&type=5 "When you construct a category import file, specify column headings that correspond to category path, URL slug, and category description information. Each row in the file represents a category and its structure. The column headings are case-insensitive, and the columns can be in any order.").
7. You can also add a URL slug directly on a Product or Category record. In the navigation sidebar, select **Products** or **Categories**. Select a product or category. On the SEO tab, click **Add URL Slug**.
    
    ![SEO tab on a Product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_url_slug.png)

#### See Also

- [Import Data Using a CSV File to a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_import_products_global.htm&language=en_US)
- [Make Objects Available for SEO](https://help.salesforce.com/s/articleView?id=experience.networks_seo_object_access.htm&language=en_US)
- [Secure Guest Users’ Sharing Settings and Record Access](https://help.salesforce.com/s/articleView?id=platform.networks_secure_guest_user_sharing.htm&language=en_US)
- [Default Object CRUD Permissions for B2B and D2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_CRUD_perms.htm&language=en_US)