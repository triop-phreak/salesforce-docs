---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c770a416c8dab5d2b69061a03873ecfb3e35df195e2db6339d14977a3885d9e
title: ccdl_product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f66b44530ec6a74011a3aeb452396d7b12f4610d86769dbe14b479cac8e300c9
description: Contains detailed information about B2C Commerce products and SKUs. Each record represents a product with its core attributes, identifiers, and metadata.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_product

Contains detailed information about B2C Commerce products and SKUs. Each record represents a product with its core attributes, identifiers, and metadata.

Default refresh frequency: **Daily**.

Primary Key: productId.

This table contains the union of:

- **Goods Products:** Hard goods that can be purchased. Goods products contain inventory records. B2C Commerce product types considered goods products include standard products, variation products, and options products.
- **Master Products:** Containers for some types of products. Master products don't have inventory records. B2C Commerce product types considered master products include master variations and master variations with product options.
- **Bundle Products:** Products that can be purchased as a group. Bundle products can contain independent inventory records for the bundle and the products that make up the bundle. B2C Commerce product types that represent bundle products include product bundles and product bundles with product options.

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| brand | String | Brand name |
| bundledProduct | Boolean | Whether product is part of a bundle |
| createdDate | Date | Record creation timestamp |
| ean | String | European Article Number |
| longDescription | String | Detailed product description |
| manufacturerName | String | Manufacturer name |
| manufacturerSKU | String | Manufacturer's SKU |
| mastered | Boolean | Whether product is a variant of a master |
| masterProductId | String | Parent master product identifier for variants |
| minOrderQuantityUnit | String | Unit for minimum order quantity |
| minOrderQuantityValue | BigDecimal | Minimum order quantity value |
| modifiedDate | Date | Last modification timestamp |
| name | String | Product name |
| optionProduct | Boolean | Whether product has configurable options |
| productId | String | Unique product identifier |
| productType | String | Type of product (for example, ITEM, MASTER, BUNDLE) |
| shortDescription | String | Brief product description |
| simpleProduct | Boolean | Whether this is a simple (non-variant) product |
| sku | String | Stock keeping unit |
| stepQuantityUnit | String | Unit for quantity step |
| stepQuantityValue | BigDecimal | Quantity increment step value |
| taxClassID | String | Tax classification identifier |
| tenantId | String | Tenant identifier |
| unit | String | Product unit |
| unitMeasure | String | Unit of measure |
| unitQuantityUnit | String | Unit for quantity |
| unitQuantityValue | BigDecimal | Unit quantity value |
| upc | String | Universal Product Code |
| validFrom | Date | Product availability start date |
| validTo | Date | Product availability end date |
| version | String | Schema version identifier |