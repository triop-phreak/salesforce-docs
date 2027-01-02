---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54c488d16b96d53c2abab4a192bdc582d73c3e5a5d4f7462798545015ea8c651
title: "B2C Commerce: Product Catalog Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-b2ccommerce-productcatalog.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-b2ccommerce-productcatalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ede4fcb93084e1c551c83998915cd4e3dd91e8ef338ad5afc9f18fc1c1d1709
products:
  - Data 360
---
# B2C Commerce: Product Catalog Mapping

After a data stream is deployed, the Salesforce B2C Commerce Order data bundle automatically maps source objects from B2C Commerce to data model objects (DMO)s in Data 360. The Product Catalog object represents categories and products used to organize merchandise.

## DLO to DMO Mapping

These data mappings relate to the Product Catalog object used with the B2C Commerce connector. You can add or customize the data mappings.

| DLO Field   | DLO Field Data Type | DMO             | DMO Field Name       |
| ----------- | ------------------- | --------------- | -------------------- |
| catalogId   | text                | Product Catalog | Product Catalog Id   |
| createdDate | date                | Product Catalog | Created Date         |
| displayName | text                | Product Catalog | Product Catalog Name |
