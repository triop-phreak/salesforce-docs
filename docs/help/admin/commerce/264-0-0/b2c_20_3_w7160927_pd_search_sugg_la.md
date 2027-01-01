---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 630a1bc92129d478286d3ea2fb8527ad28ba02124227bc89c54eadf915783c8e
title: Find a Page Designer Page Using Search Suggestions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_3_w7160927_pd_search_sugg_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_3_w7160927_pd_search_sugg_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0695ee7f69b7cb37dfbaec12aa45f661729626e106a0b0cafc3ecb29f69deb77
description: You can now implement search suggestion support for Page Designer pages. When a customer starts to enter a search term on the storefront, the storefront application suggests related search terms. And the customer can select from a list of Page Designer pages applicable to the suggested search terms.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Find a Page Designer Page Using Search Suggestions

You can now implement search suggestion support for Page Designer pages. When a customer starts to enter a search term on the storefront, the storefront application suggests related search terms. And the customer can select from a list of Page Designer pages applicable to the suggested search terms.

Why: This feature allows customers to find a Page Designer page as easily as any other page.

How: Page Designer pages don't reside in folders like other content assets. We implemented a new `setFilteredByFolder()` method for the SearchModel API that allows a developer to disable searching by folders. When `setFilteredByFolder()` is disabled, search suggestions find content assets not in folders.

For more information, see [Enable Search and Search Suggestions for Page Designer Pages](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-dev-for-page-designer.html).