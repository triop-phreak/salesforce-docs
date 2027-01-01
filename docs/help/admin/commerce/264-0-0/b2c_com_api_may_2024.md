---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cac8ce42421c0d0a2907502c417a50e0474efd4cf251054c58e1ac4c9aac880
title: May 2024
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_com_api_may_2024.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_com_api_may_2024.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b1cb6e8c5e10bb1824f6cde88d88522de4886a876aac2f2176ac2b079f39896
description: Deprecation Notification, SCAPI Features, SLAS Features
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# May 2024

Deprecation Notification, SCAPI Features, SLAS Features

For more detailed release information, see[B2C Commerce API Release Notes](https://developer.salesforce.com/docs/commerce/commerce-api/references/about-commerce-api/about.html).

**Deprecation Notification**

The following Shopper Baskets (v1 and v2) endpoints are deprecated and are no longer supported:

- [addPriceBooksToBasket](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets?meta=addPriceBooksToBasket)
- [getPriceBooksForBasket](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets?meta=getPriceBooksForBasket)

**SCAPI Features**

- The new [Preferences API](https://developer.salesforce.com/docs/commerce/commerce-api/references/preferences?meta=Summary) allows you to retrieve Site and Global preferences.
- The Shopper Products API [`getCategories` endpoint](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-products?meta=getCategories) now provides the `onlineSubCategoriesCount` property.
- Internal infrastructure upgrade and security updates. No customer impact is anticipated.
- With B2C Commerce version 24.5, the Shopper Baskets API supports patching variations within product bundles in a single call. This enhancement provides:
    - More efficient and streamlined product bundle management, making it easier to update multiple variations within a bundle without the need for multiple API calls.
    - Increased productivity for developers managing complex product bundles.

For details, see [`updateItemInBasket`](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets?meta=updateItemInBasket).

**SLAS Features**

- SLAS now allows shoppers to have multiple clients and authenticate on the same device with a single USID, provided the clients use their respective refresh\_tokens to refresh their sessions.
- SLAS IDP integration has enhanced error handling to return more meaningful error messages to the caller. No change in error code information.
- The refined error message: “The Account is disabled” is returned for any user account disabled in B2C Commerce. No change in the error code.
- [Shopper Custom Object](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-custom-objects?meta=Summary) API scopes are now limited to 20 entries. This is now enforced in both SLAS API and SLAS Admin UI.
- Enhanced SLAS internal error handling and log messages.
- SLAS database performance improvements. No customer impact is anticipated.
- SLAS internal infrastructure optimization. No customer impact is anticipated.