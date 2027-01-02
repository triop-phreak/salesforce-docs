---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75c94ecdd478e522ae9131f04015d8e80541b885e4139cc992bea7952b5315da
title: "B2C Commerce: Product Category Product Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-b2ccommerce-productcategoryproduct.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-b2ccommerce-productcategoryproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 405bbab06a1d4e3b2b4d5ed01b03c204db6e9c7cdf1e233be52491268d30b3cd
products:
  - Data 360
---
# B2C Commerce: Product Category Product Mapping

After a data stream is deployed, the Salesforce B2C Commerce Order data bundle automatically maps source objects from B2C Commerce to data model objects (DMO)s in Data 360. The Product Category Product object represents categories of products.

## DLO to DMO Mapping

These data mappings relate to the Product Category Product object used with the B2C Commerce connector. You can add or customize the data mappings.

| DLO Field                | DLO Field Data Type | DMO                      | DMO Field Name              |
| ------------------------ | ------------------- | ------------------------ | --------------------------- |
| unique_id                | text                | Product Category Product | Product Category Product Id |
| unique_productCategoryId | text                | Product Category Product | Product Category            |
| productId                | text                | Product Category Product | Product                     |
