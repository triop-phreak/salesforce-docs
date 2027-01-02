---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72425b9fb603b0dac1a2d9948b672be1ba568fbbd19a5569e92bfb1e80a01ce7
title: "B2C Commerce: Master Product Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-b2ccommerce-masterproduct.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-b2ccommerce-masterproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfbf227b541831db7c017af5ad7ccbb8f68e4983bed2e3304188f47eb90db621
products:
  - Data 360
---
# B2C Commerce: Master Product Mapping

After a data stream is deployed, the Salesforce B2C Commerce Order data bundle automatically maps source objects from B2C Commerce to data model objects (DMO)s in Data 360. The Master Product object is a container for some types of products. Master products don’t have inventory records.

## DLO to DMO Mapping

These data mappings relate to the Master Product object used with the B2C Commerce connector. You can add or customize the data mappings.

| DLO Field             | DLO Field Data Type | DMO            | DMO Field Name               |
| --------------------- | ------------------- | -------------- | ---------------------------- |
| brand                 | text                | Master Product | Brand                        |
| longDescription       | text                | Master Product | Product Long Description     |
| manufacturerName      | text                | Master Product | Manufacturer Name            |
| minOrderQuantityValue | number              | Master Product | Minimum Order Quantity Count |
| name                  | text                | Master Product | Product Name                 |
| productId             | text                | Master Product | Master Product Id            |
| shortDescription      | text                | Master Product | Product Description          |
| sku                   | text                | Master Product | Product SKU                  |
| validFrom             | text                | Master Product | Valid From Date              |
| validTo               | text                | Master Product | Valid To Date                |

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


**note:** Where possible, we changed noninclusive terms to align with our company value of Equality. We retained noninclusive terms to document a third-party system, but we encourage the developer community to embrace more inclusive language. We can update the term when it’s no longer required for technical accuracy.
