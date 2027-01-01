---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42c57942a92392610bf754d17b9bd300b7b410e1d2211e906ca55a7c101bf187
title: Enable Searching for a Page Designer Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_enable_search_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_enable_search_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13512fa71dc883d85df1e7b052434df062bf609d5337237a57d620df70424ab5
description: Make a B2C Commerce Page Designer page discoverable in storefront site search. In Page Settings, mark the page searchable, add it to the sitemap, and assign search keywords so customers find it when they search your storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Enable Searching for a Page Designer Page

Make a B2C Commerce Page Designer page discoverable in storefront site search. In Page Settings, mark the page searchable, add it to the sitemap, and assign search keywords so customers find it when they search your storefront.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Before you can make a page searchable, a Page Designer developer must implement and configure searching for your Page Designer pages.

See [Search Configuration for Page Designer Pages](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-dev-for-page-designer.html#search-configuration-for-page-designer-pages) for information about the development work required to implement searching.

1. From the visual editor, open the page.
2. Click the Page Settings icon. ![Icon that opens Page Settings window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_page_settings_icon.png)
3. Click **Site Search**.
4. To make the page searchable, select **Page searchable in storefront**.
    
    When selected, B2C Commerce indexes the Name, ID, and Page Description attributes. Select them in **Searchable Attributes** in Business Manager.
5. To help search engines crawl your site, select **Page included in sitemap**.
6. If you selected **Page included in sitemap**, select these two optional values.
    1. Select a change frequency. The change frequency is a hint to search engines about how often the page's content changes.
    2. Select a priority. Valid values are between 0.0 and 1.0 with 0.05 increments. The priority tells search engines which of your pages to crawl first. A higher value means higher priority for crawling.
7. Enter **Search Keywords** that customers are likely to use when searching for the page.
    
    Separate multiple keywords using a space or comma.
8. Click **Save**.
9. Include Name and Description as content index attributes.

#### See Also

- [Configure SEO Settings for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_config_seo_settings_for_pd.htm&release=264.0.0&type=5 "Set the search-engine optimization metadata for a B2C Commerce Page Designer page, including its URL, page title, meta description, and meta keywords, so external search engines index and rank the page. This procedure doesn't apply to dynamic Product Detail or Product List pages, which use Page Meta Tag Rules instead.")
- [Create a Search-Driven Redirect for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_create_search_driven_redirect.htm&release=264.0.0&type=5 "Route a storefront search to a specific B2C Commerce Page Designer page. In Business Manager Search, create a search-driven redirect that maps one or more keywords to the page's ID as the Content ID.")