---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91df21b5785e62f32d311cac63b4ce7158e674d66e45d4b93c3e0a5b5141768f
title: August 2025
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_com_api_aug_2025.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_com_api_aug_2025.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1743c5362fff88ca21990aa57b9351d3a8cb13dea22c22772ed18e658590cc6
description: SCAPI and SLAS
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# August 2025

SCAPI and SLAS

For more detailed release information, see [B2C Commerce API Release Notes](https://developer.salesforce.com/docs/commerce/commerce-api/references/about-commerce-api/about.html).

SCAPI:

- For [Shopper Baskets v1](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets?meta=Summary), [Shopper Baskets v2](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets-v2?meta=Summary), [Shopper Customers](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-customers?meta=Summary), and [Shopper Orders](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-orders?meta=Summary), a new optional field called `qualifyingProductItemId` has been added to the `ProductItem` schema to help you reference the specific product that qualified the bonus promotion.
- Enhanced the Shopper Search API to support custom attribute retrieval for product search and search suggestions.
    - [Product Search](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-search?meta=productSearch): Use the new query parameter `includedCustomVariationProperties` to specify up to 5 custom properties to return with product search results.
    - [Get Search Suggestions](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-search?meta=getSearchSuggestions): Use the new query parameters `expand` and `includedCustomProductProperties` to specify up to 5 custom properties to return with product suggestions.

SLAS:

- To enhance security and align with OAuth 2.1 specifications, reuse of the same `refresh_token` for public clients is now prohibited. Implement one-time usage for the `refresh_token`, using the new `refresh_token` issued by SLAS on each `/token` call. For details, see [Access Tokens and Refresh Tokens](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas.html#access-tokens-and-refresh-tokens).