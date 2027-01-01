---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9f2ef4dc0a986495c46e576687cdb5d15f739354dcb27fd5676d2cdf615ba87
title: B2C Commerce Catalog Design
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_catalog_design.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_catalog_design.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4370e4d87dd01ae5ef296965482582c09bf0cb27276cf8d47722a8180e58822f
description: In B2C Commerce Business Manager, you can enter product data manually or you can import the data in an XML file and edit the data. Most customers import product data from their Product Information Management system or other system of record, and then enhance it in Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Catalog Design

In B2C Commerce Business Manager, you can enter product data manually or you can import the data in an XML file and edit the data. Most customers import product data from their Product Information Management system or other system of record, and then enhance it in Business Manager.

When designing your catalog, you can configure product data to include variations, descriptions, images, video, pricing, and inventory.

The categories and subcategories in your catalog can function as the navigation for your storefront. Configure category navigation so that customers can easily locate products they want, and even find some they don't yet know that they want. Define your catalog so that as customers traverse to a product, they see product recommendations, and promotional offers.

We recommend creating two catalogs: the standard catalog and the storefront catalog.

- The product catalog mirrors the structure of your external system of record for products. You don't assign the product catalog to a site. Instead, the product catalog owns the products you want to merchandise, and it reflects the organization of your inventory, fulfillment, or product management systems.
- The storefront catalog is where you create categories that appear on your storefront. Assign products to storefront categories to show them on the storefront. A storefront has one catalog: the storefront catalog. Your storefront navigation uses the category structure that you create in a storefront catalog.

## Catalog Configuration

In addition to configuring products in B2C Commerce categories, further define your catalog to add functionality to your storefront. After you create your standard catalog, finish the storefront catalog: create categories, set attributes, define image paths and search, and assign page meta tag rules. Find these options under the tabs in Business Manager.

## Maintain and Deploy Catalogs

You create and maintain B2C Commerce catalogs on your staging instance, and then replicate them to the development instance for testing. After you test the catalogs, you replicate them from the staging instance to the production instance.

#### See Also

- [B2C Commerce Catalogs](https://help.salesforce.com/s/articleView?id=cc.b2c_catalogs.htm&release=264.0.0&type=5 "B2C Commerce stores your product data in a catalog. A catalog is a collection of the products that you sell, organized into different categories. Every B2C Commerce site needs at least one catalog. Many organizations structure a catalog's categories to match a system of record, such as a Product Information Management (PIM) system.")