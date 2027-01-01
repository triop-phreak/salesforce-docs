---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f405ba75da41f0afaffb80a8f329ee98d6cc890988385b362fcb2c005328367
title: Create a Search-Driven Redirect for a Page Designer Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_search_driven_redirect.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_search_driven_redirect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 045802f7b4848458c452779de16e5983203e0c094415440c1f0796758d34fe3c
description: Route a storefront search to a specific B2C Commerce Page Designer page. In Business Manager Search, create a search-driven redirect that maps one or more keywords to the page's ID as the Content ID.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Search-Driven Redirect for a Page Designer Page

Route a storefront search to a specific B2C Commerce Page Designer page. In Business Manager Search, create a search-driven redirect that maps one or more keywords to the page's ID as the Content ID.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Before you create a search-driven redirect, note the ID of the Page Designer page you want to route to. The Page ID is listed in the General section of the Page Settings window.

To also make the page itself discoverable in storefront site search, see [Enable Searching for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_search_task.htm&release=264.0.0&type=5 "Make a B2C Commerce Page Designer page discoverable in storefront site search. In Page Settings, mark the page searchable, add it to the sitemap, and assign search keywords so customers find it when they search your storefront.").

1. Click **App Launcher** ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Search** | **Search Driven Redirects**.
2. Click **New**.
3. Select a language and click **Apply**.
4. Enter one or more keywords, separated by commas, that you expect the customer to enter when searching for a page.
5. If you want the redirect to be online and used by B2C Commerce, select **Online**.
6. To use HTTPS as the destination protocol, select **Secure**.
7. Select what to redirect to in the Action picklist.
    - If you selected a product, category, or content page, enter the page ID in the next input box or click **...** to select the page.
    - If you selected **Redirect to URL**, enter the URL to redirect to.
    - If you selected **Redirect to Pipeline**, enter the pipeline to redirect to.
8. Click **Apply**.

#### See Also

- [Enable Searching for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_search_task.htm&release=264.0.0&type=5 "Make a B2C Commerce Page Designer page discoverable in storefront site search. In Page Settings, mark the page searchable, add it to the sitemap, and assign search keywords so customers find it when they search your storefront.")
- [Configure SEO Settings for a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_config_seo_settings_for_pd.htm&release=264.0.0&type=5 "Set the search-engine optimization metadata for a B2C Commerce Page Designer page, including its URL, page title, meta description, and meta keywords, so external search engines index and rank the page. This procedure doesn't apply to dynamic Product Detail or Product List pages, which use Page Meta Tag Rules instead.")