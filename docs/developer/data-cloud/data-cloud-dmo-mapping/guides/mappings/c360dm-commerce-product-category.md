---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cf97e3b743590784c9e78641075b0eb56dbc2de0b66ea95e887f6fa8a0af06c
title: "Commerce: Product Category Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-product-category.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-product-category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5cd3f672148137ac25d5045090047517e292ee2aa25ba58628048772ea3c1d62
products:
  - Data 360
---
# Commerce: Product Category Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Product Category data is about categories and subcategories organize and group products in your catalog and on your storefront. For example, an outdoors outfitter site uses the Boots, Climbing Gear, and Outerwear categories to organize products on their storefront.

## DLO to DMO Mapping

These data mappings relate to the ProductCategory object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field        | DLO Field Data Type | DMO             | DMO Field Name   |
| ---------------- | ------------------- | --------------- | ---------------- |
| Id               | ID                  | ProductCategory | id               |
| CatalogId        | reference           | ProductCategory | productCatalogId |
| ParentCategoryId | reference           | ProductCategory | parentCategoryId |
| Description      | textarea            | ProductCategory | Description      |
| Name             | string              | ProductCategory | Name             |
| CreatedDate      | dateTime            | ProductCategory | CreatedDate      |
| LastModifiedDate | dateTime            | ProductCategory | LastModifiedDate |
