---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47984433653ef5b3399b7748240127be55d4f09386128b23857f8c9d9fcaa85a
title: Build Modern Shopping Experiences with PWA Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/pwa_kit_rn_2_7_0_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.pwa_kit_rn_2_7_0_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 270ad813786902d59413196c73248723e579e8080bf0a47722b438650c4a67c2
description: The Progressive Web App (PWA) Kit is a new storefront technology for headless commerce using Salesforce Commerce APIs and React. It provides front-end developers with a more flexible and agile approach to build and maintain modern shopping experiences. This release focuses on localization updates and improvements related to SEO, performance, and shopper experience.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Build Modern Shopping Experiences with PWA Kit

The Progressive Web App (PWA) Kit is a new storefront technology for headless commerce using Salesforce Commerce APIs and React. It provides front-end developers with a more flexible and agile approach to build and maintain modern shopping experiences. This release focuses on localization updates and improvements related to SEO, performance, and shopper experience.

**Where:** Available to all Salesforce B2C Commerce customers.

**When:** March 3rd, 2023

**Why:** Each change has a numbered link to the relevant pull request in the open-source repository.

**Featured Changes**

- Initial release of Page Designer page rendering support in `template-retail-react-app`.
- Support for product-set product types in `template-retail-react-app`.
- Support for Node 16 across the board for PWA Kit

**Changes to commerce-sdk-react-preview**

- Add Page/Region/Component components for shopper experience/page designer page rendering [#963](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/963).
- Namespace `Auth` storage keys with site identifier to allow multi-site support [#911](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/911).
- Add Shopper Experience `usePage` and `usePages` hooks[#958](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/958).
- Refactors and security package updates.

**Changes to pwa-kit-dev**

- Add explicit `ws` dependency [#865](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/865).
- Security package updates.

**Changes to pwa-kit-runtime**

- Support Node 16 [#965](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/965).
- Security package updates.

**Changes to template-retail-react-app**

- Add Page Designer ImageTile component [#967](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/967).
- Add Page Designer ImageWithText component [#991](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/991).
- Add Page Designer carousel component [#977](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/977).
- Add Page Designer layout components [#993](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/993).
- Support the product-set type [#1019](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/1019).

**New Contributors**

- Thanks [@breadadams](https://github.com/breadadams) for your first contribution in [#950](https://github.com/SalesforceCommerceCloud/pwa-kit/pull/950).

**Full Changelog**

- [v2.6.0...v2.7.0](https://github.com/SalesforceCommerceCloud/pwa-kit/compare/v2.6.0...v2.7.0)

**How:** The PWA Kit is available as an open-source project on GitHub. To get started, see the documentation on the [Salesforce Developers](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/getting-started.html) site.