---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2f700a8e7333eea0addc9939d25e8de9d6e77ff3b09f7779fffd3cadd3474db
title: B2C Commerce Catalog Scenarios
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_catalog_scenarios.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_catalog_scenarios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bd5a1215e063748219c41c8462d105c48ece1b66d06e67b6e0b73b023e96047
description: These are some common ways that you can configure and use B2C Commerce catalogs to merchandise your products.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Catalog Scenarios

These are some common ways that you can configure and use B2C Commerce catalogs to merchandise your products.

## Manage Products in a Single Catalog

You manage all your B2C Commerce products in one catalog and want the storefront to use the same structure.

Catalog A has the category definitions, product definitions, and internal classification of your standard catalog. This structure matches your inventory system. When you assign Catalog A to your storefront, its categories become the storefront's navigation structure.

![Catalog A with category definitions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_catalogs_catalog_scenarios_1.png)

## Manage Products in a Different Category Configuration

You have one B2C Commerce storefront, but you want to organize products differently there than in your organization.

- Catalog A has the category definitions, product definitions, and internal classification of your standard catalog.
- Catalog B has its own categories. You assign the products from Catalog A to those categories.
- You assign Catalog B to the storefront. Catalog B's categories become the storefront's navigation structure.

![Catalog A and Catalog B with different category definitions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_catalogs_catalog_scenarios_2.png)

## Share Products Among Multiple Storefronts

You want to sell products in two B2C Commerce storefronts, but you want to edit them in the same structure as your inventory system.

- Catalog A has the category definitions, product definitions, and internal classification of your standard catalog. You don't assign Catalog A to a storefront.
- Catalog B has the categories that you want for Storefront 1 navigation. You assign Catalog B to Storefront 1 and assign products from Catalog A to its categories.
- Catalog C has the categories that you want for Storefront 2 navigation. You assign Catalog C to Storefront 2 and assign products from Catalog A to its categories.

A storefront shows only the products in its assigned catalog. For example, PN003 appears only on Storefront 2. PN004 appears on both storefronts.

A product can also appear in multiple categories. For example, PN004 appears in both the Video and Sale categories on Storefront 1.

![Share products across multiple storefronts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_catalogs_catalog_scenarios_3.png)

## Share Products Between Two Storefronts

You have a stable Storefront A and a sale Storefront B that changes monthly.

- Catalog A has all product definitions for both storefronts and the category definitions for Storefront A.
- Catalog B has a few storefront-specific products and the categories for Storefront B.

![Share products between two storefronts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_catalogs_catalog_scenarios_4.png)

#### See Also

- [B2C Commerce Catalogs](https://help.salesforce.com/s/articleView?id=cc.b2c_catalogs.htm&release=264.0.0&type=5 "B2C Commerce stores your product data in a catalog. A catalog is a collection of the products that you sell, organized into different categories. Every B2C Commerce site needs at least one catalog. Many organizations structure a catalog's categories to match a system of record, such as a Product Information Management (PIM) system.")