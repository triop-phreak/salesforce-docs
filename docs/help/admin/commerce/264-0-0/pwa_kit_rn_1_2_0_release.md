---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d26b9a3c4a9196fa24b7f24947e4236a9677ac345ccb616296bab28eaf8fdb48
title: Build Modern Shopping Experiences with PWA Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/pwa_kit_rn_1_2_0_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.pwa_kit_rn_1_2_0_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5851684311d8c9b6f4e3203ed4d30bf97971044da4d15672b8ffb7998044a09
description: The Progressive Web App (PWA) Kit is a new storefront technology for headless commerce using Salesforce Commerce APIs and React. It provides front-end developers with a more flexible and agile approach to build and maintain modern shopping experiences. This release focuses on localization updates and improvements related to SEO, performance, and shopper experience.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Build Modern Shopping Experiences with PWA Kit

The Progressive Web App (PWA) Kit is a new storefront technology for headless commerce using Salesforce Commerce APIs and React. It provides front-end developers with a more flexible and agile approach to build and maintain modern shopping experiences. This release focuses on localization updates and improvements related to SEO, performance, and shopper experience.

**Where:** Available to all Salesforce B2C Commerce customers.

**When:** November 18, 2021

**Why:** Each change has a numbered link to the relevant pull request in the open-source repository.

**Retail React App Localization**

You can now build translation bundles using npm as well as associate locale selectors with preferred currencies. You can also keep all localization-related configurations in one place. For more information, see the [Localization README](https://github.com/SalesforceCommerceCloud/pwa-kit/blob/develop/packages/pwa/app/translations/README.md).

- Use the preferred currency when switching locales [#105](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/105)
- When adding a locale, minimize configuring the locale selector UI by having a list of commonly used locales [#175](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/175)
- Rename the extract-messages and compile-messages commands to extract default translations and compile translations [#160](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/160)
- For search engine crawlers, add hreflang links to the current page’s HTML [#137](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/137)
- Allow individual Commerce API calls to pass in a different locale or currency and override the global value [#177](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/177)
- Enabling pseudo locale affects only the loading of the translation messages. The rest of the app still knows about English and the other locales. [#177](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/177)
- Fix regression with loading the correct translation file [#193](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/193)
- Fix Missing Locale param for Commerce API calls [#174](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/174)

**Retail React App Performance and Usability**

A new [simplified home page](https://pwa-kit.mobify-storefront.com/) makes it easier to get started with developing your storefront. We also implemented fixes for performance and usability.

- Simplified storefront home page [#201](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/201)
- Add `cache-control` header to product details page [#172](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/172)

**Retail React App Shopper Experience**

Improvements in Einstein recommendation and wishlists enhance the shopper experience.

- Ensure `cookieId` value is always sent for Einstein recommendations [#179](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/179)
- Integrate wishlist with Einstein recommended products [#131](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/131)
- Enable favorite icons on product tiles for guest users [#173](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/173)
- Enable adding wishlist items to the cart [#158](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/158)
- Renamed `CartItemVariant` to `ItemVariantProvider` to improve reuse [#155](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/155)

**Fixes and Security Updates**

- Removed x-powered-by HTTP response header [#165](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/165)
- Upgraded chakra-ui/react to version ^1.7.1 [#204](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/204)
- Upgraded copy-webpack-plugin to fix tar vulnerability [#181](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/181)
- Cleared SLAS tokens when OID is changed so that when you connect to a different sandbox, the new tokens are used [#178](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/178)
- Updated security package

Full changelog [v1.1.0...v1.2.0](https://github.com/SalesforceCommerceCloud/pwa-kit/compare/v1.1.0...v1.2.0)

**How:** The PWA Kit is available as an open-source project on GitHub. To get started, see the documentation on the [Salesforce Developers](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/overview) site.