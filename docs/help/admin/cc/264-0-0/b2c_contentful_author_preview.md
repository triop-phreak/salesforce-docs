---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ffc6fd599a15e88fd033177aae792d6be615f1411a279bf34f1d853f8c06d6c
title: Author and Preview Content in the Contentful Web App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_contentful_author_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_contentful_author_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 228d009903295fbe118ba0d18ca4c864900411e129d0ae853041766112ef0b11
description: Use Contentful with Salesforce B2C Commerce in two ways. The Salesforce Commerce Cloud app, which you install from the Contentful Marketplace, lets Contentful pull B2C Commerce data into Contentful entries.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Author and Preview Content in the Contentful Web App

Use Contentful with Salesforce B2C Commerce in two ways. The Salesforce Commerce Cloud app, which you install from the Contentful Marketplace, lets Contentful pull B2C Commerce data into Contentful entries.

The Contentful Integration Commerce app in Business Manager adds the markup that Contentful Live Preview needs. You can then select and edit content in Contentful and see live updates in Storefront Next on a Managed Runtime environment.

## Author Content in the Contentful Web App

You install the [Salesforce Commerce Cloud App](https://www.contentful.com/marketplace/salesforce-commerce-cloud/) from the Contentful Marketplace. The app integrates Salesforce B2C Commerce into the Contentful web app and lets Contentful pull B2C Commerce data into Contentful entries. The app supports these types of data.

- Products: Feature specific products in a hero, carousel, or editorial story.
- Product categories: Link banners and navigation tiles to live categories, and build category-specific content for product listing pages (PLPs).
- Customer groups: Target or personalize content for segments, such as loyalty members or first-time shoppers.
- Promo codes: Show the current promotion code in a banner or callout.
- Campaigns: Match content to the campaigns that are live in B2C Commerce.
- Store information: Show store details for local events, pickup messaging, or store-specific promotions.

Merchants select this data from a list of live B2C Commerce records instead of typing category IDs, promo codes, or campaign details by hand. This approach prevents typos and expired codes from causing broken links or incorrect offers on the storefront.

## Preview Storefront Next Content in the Contentful Web App

Select and edit content in Contentful, and see live updates in Storefront Next on a Managed Runtime environment. The content renders on the server through Storefront Next, so storefront performance and search engine optimization (SEO) are preserved.

![Live preview of the storefront content in Contentful](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_contentful_live_preview.png)

Merchants manage hero banners, promotional slots, editorial blocks, and category page content in Contentful instead of in storefront code.