---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe08705c791072f8431e034d77d46d5396de8b6677f46f2baac9419de9db4d26
title: "Commerce: Product Catalog Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-commerce-product-cat.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-commerce-product-cat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 598686b211f3e592510d712cea3354c37d9799eefccc7190bb991f0099e8798c
products:
  - Data 360
---
# Commerce: Product Catalog Mapping

After a data stream is deployed, the Commerce data bundle automatically maps data from Commerce Cloud to data model objects (DMO)s in Data 360. Product Catalog data is a catalog used for a business process. For example, inventory or merchandising.

## DLO to DMO Mapping

These data mappings relate to the ProductCatalog object included in the Salesforce Commerce connector and how that data connects to DMOs.

| DLO Field        | DLO Field Data Type | DMO            | DMO Field Name   |
| ---------------- | ------------------- | -------------- | ---------------- |
| Id               | ID                  | ProductCatalog | id               |
| Name             | string              | ProductCatalog | Name             |
| CreatedDate      | dateTime            | ProductCatalog | CreatedDate      |
| LastModifiedDate | dateTime            | ProductCatalog | LastModifiedDate |
