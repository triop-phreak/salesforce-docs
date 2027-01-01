---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a223f47905c2b343eb8dd8981be5a68cc60cd6a7e4f9250544598392edc8cee1
title: Configure SEO Settings for a Page Designer Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_config_seo_settings_for_pd.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_config_seo_settings_for_pd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f32ceb70ca099444e02f2c58e7acc373ccb9767c0d32d3b4b3ec456f9da47925
description: Set the search-engine optimization metadata for a B2C Commerce Page Designer page, including its URL, page title, meta description, and meta keywords, so external search engines index and rank the page. This procedure doesn't apply to dynamic Product Detail or Product List pages, which use Page Meta Tag Rules instead.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure SEO Settings for a Page Designer Page

Set the search-engine optimization metadata for a B2C Commerce Page Designer page, including its URL, page title, meta description, and meta keywords, so external search engines index and rank the page. This procedure doesn't apply to dynamic Product Detail or Product List pages, which use Page Meta Tag Rules instead.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Before you configure search settings for users, a Page Designer developer must enable and configure searching.

See [Search Configuration for Page Designer Pages](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-dev-for-page-designer.html#search-configuration-for-page-designer-pages) for information about the development work required to implement searching.

If your page is a dynamic Product Detail or Product List page for which the content changes based on which category or product renders, the following procedure isn’t applicable. When you click the SEO tab in Page Settings, a message directs you to the Page Meta Tag Rules feature in Business Manager. Use Page Meta Tag Rules to generate and manage meta tags for Product Detail and Product List pages. If you don’t use Page Meta Tag Rules, the dynamic Product Detail or Product List page uses Search Engine Optimization Support settings you’ve configured for the category or product rendered.

1. From the visual editor, open the page.
2. Click the Page Settings icon. ![Icon that opens Page Settings window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_page_designer_page_settings_icon.png)
3. Click **SEO**.
4. Enter a URL, title, description, or up to 10 meta keywords.
5. Click **Save**.

#### See Also

- [Enable Searching for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_search_task.htm&release=264.0.0&type=5 "Make a B2C Commerce Page Designer page discoverable in storefront site search. In Page Settings, mark the page searchable, add it to the sitemap, and assign search keywords so customers find it when they search your storefront.")
- [Create a Search-Driven Redirect for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_create_search_driven_redirect.htm&release=264.0.0&type=5 "Route a storefront search to a specific B2C Commerce Page Designer page. In Business Manager Search, create a search-driven redirect that maps one or more keywords to the page's ID as the Content ID.")