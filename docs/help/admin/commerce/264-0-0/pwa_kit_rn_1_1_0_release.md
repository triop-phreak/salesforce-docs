---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c05b96e1abf384a3c70701c31cea0047aaec7cf3c8a9fc6369beaaaf0d55d2bd
title: Build Modern Shopping Experiences with PWA Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/pwa_kit_rn_1_1_0_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.pwa_kit_rn_1_1_0_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5dc4dd014691c8bfcf9ebd5a2386dd0ddb19f2ff5d998da266ec39c36d858c9
description: The Progressive Web App (PWA) Kit is a new storefront technology for headless commerce using Salesforce Commerce APIs and React. It provides front-end developers with a more flexible and agile approach to build and maintain modern shopping experiences. This release focuses on minor fixes and enhancements around quantity picker components, developer experience, and localization.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Build Modern Shopping Experiences with PWA Kit

The Progressive Web App (PWA) Kit is a new storefront technology for headless commerce using Salesforce Commerce APIs and React. It provides front-end developers with a more flexible and agile approach to build and maintain modern shopping experiences. This release focuses on minor fixes and enhancements around quantity picker components, developer experience, and localization.

**Where:** Available to all Salesforce B2C Commerce customers.

**When:** September 27, 2021

**Why:** Each change has a numbered link to the relevant pull request in the open-source repository.

**New components**—The default quantity picker pattern for product detail pages and cart pages provides a friendlier user experience.

- New Quantity Picker component [#102](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/102)

**Developer experience enhancements**—A helpful stack trace for non-production deployments and local development shortens debugging time.

- Improve error page design [#74](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/74)
- Ensure that generated projects ship with a working `.gitignore` file [#95](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/95)

**Performance**—Some expensive page renders are faster thanks to caching and CPU optimizations.

- Add default cache-control header to home page [#103](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/103)
- New Lazy Load Popover component [#134](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/134)

**Localization**—As part of our gradual translation of the PWA Kit across supported languages, the cart and checkout pages are prepared to accept translated messages.

- Localize cart and checkout messages [#106](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/106)

**Bug fixes**

- Fix wishlist bugs and provide better hooks for wishlist features [#64](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/64)
- Fix pseudo-localization command to use en-XB [#101](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/101)
- Remove eslint rule, which checks for Salesforce copyright [#104](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/104)
- Upgrade security inquirer package [#121](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/121)

Full changelog [v1.0.0...v1.1.0](https://github.com/SalesforceCommerceCloud/pwa-kit/compare/v1.0.0...v1.1.0)

**How:** The PWA Kit is available as an open-source project on GitHub. To get started, see the documentation on the [Salesforce Developers](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/overview) site.