---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: deec23e1f993dbb92b534ea645d4eee954f54779fb342efd20725c751b545318
title: Product Catalog Category DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-product-catalog-category-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-product-catalog-category-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88e8492274548af6ae46785f0707aa50d54a6e03b85d841f1a8e78765f2468bd
products:
  - Data 360
---
# Product Catalog Category DMO

The Product Catalog Category DMO represents a category of a product catalog, such as shoes, trucks, or housewares.

## Object API Name

`ssot__ProductCatalogCategory__dlm`

## Category

Other

## Primary Subject Area

Product

## Primary Key

Product Catalog Category ID (`ssot__Id__c`)

## Relationships

There are no relationships related to this DMO.

## All Fields

| Field Name                  | Field API Name                    | Description                                                                                                                                                           | Data Type |
| --------------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Created Date                | `ssot__CreatedDate__c`            | The date the record was created.                                                                                                                                      | dateTime  |
| Data Source                 | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object          | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| External Record ID          | `ssot__ExternalRecordId__c`       | A reference ID for an external data source system.                                                                                                                    | text      |
| External Source ID          | `ssot__ExternalSourceId__c`       | A reference ID for the system in which the external record ID was assigned.                                                                                           | text      |
| Internal Organization       | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the data record.                                                                         | text      |
| Last Modified Date          | `ssot__LastModifiedDate__c`       | he date when a user last modified the record.                                                                                                                         | dateTime  |
| Product Catalog Category ID | `ssot__Id__c`                     | A unique ID used as primary key for the Product Catalog Category DMO.                                                                                                 | text      |
