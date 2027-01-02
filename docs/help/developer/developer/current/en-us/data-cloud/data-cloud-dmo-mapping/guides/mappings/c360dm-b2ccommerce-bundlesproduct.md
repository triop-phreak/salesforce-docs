---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16105011c8794ff2ee4d73380fe45f0c4bce40051854070aacb3b713560ed8b1
title: "B2C Commerce: Bundles Product Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-b2ccommerce-bundlesproduct.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-b2ccommerce-bundlesproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a15d74d19e18543a8f793ea32f12659de09b7005751393b25b6fd66eb0709b2a
products:
  - Data 360
---
# B2C Commerce: Bundles Product Mapping

After a data stream is deployed, the Salesforce B2C Commerce Order data bundle automatically maps source objects from B2C Commerce to data model objects (DMO)s in Data 360. The Bundles Product object represents products that can be purchased as a group. Bundle products can contain independent inventory records for the bundle and the product that make up the bundle.

## DLO to DMO Mapping

These data mappings relate to the Bundles Product object used with the B2C Commerce connector. You can add or customize the data mappings.

| DLO Field             | DLO Field Data Type | DMO            | DMO Field Name               |
| --------------------- | ------------------- | -------------- | ---------------------------- |
| brand                 | text                | Bundle Product | Brand                        |
| longDescription       | text                | Bundle Product | Product Long Description     |
| manufacturerName      | text                | Bundle Product | Manufacturer Name            |
| minOrderQuantityValue | number              | Bundle Product | Minimum Order Quantity Count |
| name                  | text                | Bundle Product | Product Name                 |
| productId             | text                | Bundle Product | Bundle Product Id            |
| shortDescription      | text                | Bundle Product | Product Description          |
| sku                   | text                | Bundle Product | Product SKU                  |
| validFrom             | text                | Bundle Product | Valid From Date              |
| validTo               | text                | Bundle Product | Valid To Date                |

## Reserved Field Names

These standard field names are reserved and can’t be used as B2C Commerce custom attributes when imported into Data 360. Custom attributes that use reserved field names can cause inaccurate data to be ingested into Data 360. Data for such fields requires transformation by, for example, creating a formula field.

- version
- productId
- tenantId
- masterProductId
- simpleProduct
- optionProduct
- mastered
- bundledProduct
- name
- shortDescription
- longDescription
- minOrderQuantityValue
- minOrderQuantityUnit
- stepQuantityValue
- stepQuantityUnit
- unit
- unitQuantityValue
- unitQuantityUnit
- unitMeasure
- taxClassID
- sku
- manufacturerName
- manufacturerSKU
- brand
- upc
- ean
- validFrom
- validTo
- createdDate
- modifiedDate
