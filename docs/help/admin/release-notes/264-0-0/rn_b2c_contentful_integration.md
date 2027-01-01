---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffbd67faf83880d023d9adbea66811cd9b4a69a494e9de1f8394d5927ef5ae03
title: Integrate Contentful Content with Storefront Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_contentful_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_contentful_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3ac6cf4bd654a4b25e940f50b3323d7e54993b29d65e4a91038f97eec67ba4e
description: Install the Contentful Integration Commerce app in Business Manager to show Contentful content on your Storefront Next pages. Use live preview in Contentful to see how content looks on a Storefront Next environment before you publish. Insert Contentful content, images, and videos into storefront pages with the Page Designer components that the integration adds.
products:
  - Cross Cloud
release: "264"
---
# Integrate Contentful Content with Storefront Next

Install the Contentful Integration Commerce app in Business Manager to show Contentful content on your Storefront Next pages. Use live preview in Contentful to see how content looks on a Storefront Next environment before you publish. Insert Contentful content, images, and videos into storefront pages with the Page Designer components that the integration adds.

**Where:** This change applies to B2C Commerce and Storefront Next storefronts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note We also enhanced the existing Salesforce Commerce Cloud app, which is installed from the Contentful Marketplace, and imports Salesforce data into Contentful. The app now imports products, product variants, categories, customer groups, promo codes, campaigns, and store information from B2C Commerce, so you can reference this data in your content without entering it by hand. Previously, the app supported only products.

**How:** To install the Content Integration Commerce app in Business Manager, see [Integrate Contentful Content with Storefront Next](https://help.salesforce.com/s/articleView?id=cc.b2c_contentful_commerce_app.htm&language=en_US). Developers configure the Contentful Integration app to map Contentful content to Storefront Next React components by following the instructions in the [Contentful Commerce App](https://github.com/SalesforceCommerceCloud/commerce-app-contentful) GitHub repository.

![Guided setup of Contentful in Business Manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/b2c_contentful_guided_setup.png)

#### See Also

- [_Salesforce Help_: Integrate Contentful Content with Storefront Next](https://help.salesforce.com/s/articleView?id=cc.b2c_contentful_commerce_app.htm&type=5&language=en_US)
- [_Contentful Marketplace_: Salesforce Commerce Cloud](https://www.contentful.com/marketplace/salesforce-commerce-cloud/)
- [_Contentful Help Center_: Live Preview](https://www.contentful.com/developers/docs/tutorials/preview/live-preview/)
- [_Contentful Help Center_](https://www.contentful.com/help/)