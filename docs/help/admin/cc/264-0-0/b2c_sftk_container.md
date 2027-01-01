---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6537f01d1e2d477090e6e9363c4165f782c713016fbfccf3a8126e91e0776ac9
title: B2C Commerce Storefront Toolkit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_sftk_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_sftk_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d342c7f7ba7d3972da1c8707f39902f1b8f7c229ad36df81ffebe1dfe00a484b
description: The Storefront Toolkit tools help developers and merchants see how a B2C Commerce SiteGenesis or Salesforce Reference Architecture (SFRA) storefront is built and how it performs. Storefront Next and Composable Storefront (PWA Kit) use Storefront Preview instead of these tools. On a hybrid site, the Storefront Toolkit applies to the SFRA or SiteGenesis pages, but not to the Storefront Next or Composable Storefront pages.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Storefront Toolkit

The Storefront Toolkit tools help developers and merchants see how a B2C Commerce SiteGenesis or Salesforce Reference Architecture (SFRA) storefront is built and how it performs. Storefront Next and Composable Storefront (PWA Kit) use Storefront Preview instead of these tools. On a hybrid site, the Storefront Toolkit applies to the SFRA or SiteGenesis pages, but not to the Storefront Next or Composable Storefront pages.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

The Storefront Toolkit lets you point at a page a shopper sees and trace it back to the code, content, or rule that produced it, before anything goes to production.

For Storefront Next, see [Preview Your Storefront in Business Manager with Shopper Context](https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-storefront-preview.html). For Composable Storefront, see [Preview Your Storefront in Business Manager](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/storefront-preview-bm.html).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important The deprecated Storefront Toolkit is no longer supported and can pose security risks. New and imported sites have it turned off by default. For existing sites, disable the deprecated Storefront Toolkit and use the current Storefront Toolkit. To disable the deprecated Storefront Toolkit in Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Apps selector** | **Site** | **Site Preferences** | **Deprecated Storefront Toolkit**. Set Enable Deprecated Storefront Toolkit to **No**.

- **[Storefront Toolkit Tools in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_storefront_toolkit_tools.htm&release=264.0.0&type=5)**  
    The Storefront Toolkit tools show the templates, content, search scoring, cache status, server requests, previews, and promotions behind a B2C Commerce storefront page.
- **[Find Templates, Controllers, and Pipelines with the Page Information Tool in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_page_information_tool.htm&release=264.0.0&type=5)**  
    Identify the templates, controllers, and pipelines that create B2C Commerce page components.
- **[Open Content to Edit with the Content Information Tool in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_content_information_tool.htm&release=264.0.0&type=5)**  
    Determine the source of content assets in the B2C Commerce storefront and get a link to edit the content.
- **[Examine Search Results Using the Search Information Tool in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_search_tool.htm&release=264.0.0&type=5)**  
    The Search Information Tool shows how a shopper's product search was interpreted and how the results were ranked. The tool shows how the search engine used synonyms, hypernyms, compound words, negative search terms, and stemming, the sorting rule and its criteria, any refinements, and the text-relevance score.
- **[Get Cache Status Using the Cache Information Tool in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_cache_information_tool.htm&release=264.0.0&type=5)**  
    In B2C Commerce, caching is off while you use the toolkit, but the icons show what a shopper would see. Use them to judge how expensive each part of the page is to build. The tool covers the page and remote includes. It doesn't cover static files or third-party content. Local includes can't be cached, so they don't appear.
- **[Examine Server Calls Using the Request Log in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_request_log.htm&release=264.0.0&type=5)**  
    The Request Log shows the latest server call, plus any calls made while the log is open, including AJAX and script calls. It shows server errors and your custom log messages as they happen. To debug a script, add custom log messages and turn on custom logging in Business Manager.
- **[Preview a B2C Commerce Site](https://help.salesforce.com/s/articleView?id=cc.b2c_using_the_site_preview_tool.htm&release=264.0.0&type=5)**  
    Use the Site Preview Tool to see the B2C Commerce storefront based on a chosen date, for a customer group or source code, or for one segment of an A/B test.
- **[Test Promotions Using the Promotions Tracing Tool in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_sftk_test_promotions.htm&release=264.0.0&type=5)**  
    Use the promotions tracing tool to test promotions before publishing them to the storefront. You can see which promotions are applicable for a particular cart. If a promotion isn’t applied to a cart, see the reasons why.
- **[Storefront Toolkit Tips and Limitations in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_storefront_toolkit_tips.htm&release=264.0.0&type=5)**  
    Set up your B2C Commerce site so the Storefront Toolkit can run, and review these limits.
- **[Troubleshoot the Storefront Toolkit in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshooting_storefront_toolkit.htm&release=264.0.0&type=5)**  
    Troubleshoot some common issues with the Storefront Toolkit.