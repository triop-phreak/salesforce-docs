---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d687a8db1c25ef3a796dd1b91084a8e93aec6d8c530c3256f8d472b4e3146a4
title: "B2C Commerce: Product Category Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-b2ccommerce-productcategory.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-b2ccommerce-productcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33faec64dbeab4f8db5a4a56353d12f89155f512533eb03c43dcba06990ed0af
products:
  - Data 360
---
# B2C Commerce: Product Category Mapping

After a data stream is deployed, the Salesforce B2C Commerce Order data bundle automatically maps source objects from B2C Commerce to data model objects (DMO)s in Data 360. The Product Category object represents categories of products.

## DLO to DMO Mapping

These data mappings relate to the Product Category object used with the B2C Commerce connector. You can add or customize the data mappings.

| DLO Field                | DLO Field Data Type | DMO                      | DMO Field Name              |
| ------------------------ | ------------------- | ------------------------ | --------------------------- |
| catalogId                | text                | Product Category         | Product Catalog Id          |
| name                     | text                | Product Category         | Category Name               |
| unique_id                | text                | Product Category Product | Product Category    |
| unique_parentCategoryId  | text                | Product Category         | Parent Category             |
| unique_productCategoryId | text                | Product Category Product | Product Category            |
| validFrom                | date                | Product Category         | Active From Date            |
| validTo                  | date                | Product Category         | Active To Date              |
