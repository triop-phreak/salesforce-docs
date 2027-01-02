---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f8c8dabce7e8afac55b0b5fdff8090ffb2832a13a79637956d359b562e7439d
title: Product Catalog DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-product-catalog-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-product-catalog-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 467953e66cffa69c823d2c2a2dc16ca124fe283e33797d4aeda83d2c5cbdca0c
products:
  - Data 360
---
# Product Catalog DMO

The Product Catalog DMO represents a company's inventory or merchandising catalog.

## Object API Name

`ssot__ProductCatalog__dlm`

## Category

Other

## Primary Subject Area

Product

## Primary Key

Product Catalog ID (`ssot__Id__c`)

## Relationships

| Object           | Field           | Cardinality      | Related Object  | Related Field      |
| ---------------- | --------------- | ---------------- | --------------- | ------------------ |
| Product Category | Product Catalog | Many To One: N:1 | Product Catalog | Product Catalog ID |

## All Fields

| Field Name                                | Field API Name                        | Description                                                                                                                                | Data Type |
| ----------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| Active From Date                          | `ssot__ActiveFromDate__c`             | The date the catalog is available for use.                                                                                                 | dateTime  |
| Active to Date                            | `ssot__ActiveToDate__c`               | The date the catalog is unavailable.                                                                                                       | dateTime  |
| Created Date                              | `ssot__CreatedDate__c`                | The date when a record was created.                                                                                                        | dateTime  |
| Data Source                               | `ssot__DataSourceId__c`               | A reference ID to logical name for system that is source of records identified by external record ID.                                      | text      |
| Data Source Object                        | `ssot__DataSourceObjectId__c`         | A reference ID to logical name of object where record originated, for example a cloud storage file or another connector’s external object. | text      |
| External Record ID                        | `ssot__ExternalRecordId__c`           | A reference ID to an external data source system.                                                                                          | text      |
| External Source ID                        | `ssot__ExternalSourceId__c`           | A reference ID to system that External Record ID was assigned.                                                                             | text      |
| Internal Organization                     | `ssot__InternalOrganizationId__c`     | A reference ID to business unit or other internal organization that owns the business account.                                             | text      |
| Last Modified Date                        | `ssot__LastModifiedDate__c`           | The date when a user last modified the record.                                                                                             | dateTime  |
| Product Catalog ID                        | `ssot__Id__c`                         | A unique ID used as primary key for the Product Catalog DMO.                                                                               | text      |
| Product Catalog Name                      | `ssot__Name__c`                       | The name of the product catalog.                                                                                                           | text      |
| Product Catalog Translations Relationship | `ssot__ProductCatalogTranslations__c` |                                                                                                                                            | text      |
