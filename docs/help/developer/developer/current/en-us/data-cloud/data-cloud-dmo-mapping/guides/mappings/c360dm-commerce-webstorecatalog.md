---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4275c5fb72a0cae67bd13d084c674ca71d30cf09cdfb176f508e662fd36b32c0
title: "Commerce: Web Store Catalog Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-webstorecatalog.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-webstorecatalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2be362e585965a4c82e03a53d5690d2df695a5dffd2442b336da7d16d1441835
products:
  - Data 360
---
# Commerce: Web Store Catalog Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Web Store Catalog data is information about the products available at a store. Each record in a WebStoreCatalog data source object specifies a product catalog that organizes the products in a store.

## DLO to DMO Mapping

These data mappings relate to the WebStoreCatalog object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field        | DLO Field Data Type | DMO                    | DMO Field Name   |
| ---------------- | ------------------- | ---------------------- | ---------------- |
| Id               | ID                  | WebStoreProductCatalog | Field Name       |
| ProductCatalogId | reference           | WebStoreProductCatalog | ProductCatalogId |
| Name             | string              | WebStoreProductCatalog | Name             |
| SalesStoreId     | reference           | WebStoreProductCatalog | WebstoreId       |
