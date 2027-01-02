---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a944c350de5957a012337da1e5d3896f074d52be6dff5af443ea771858406ef
title: Product Category Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-product-category-product-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-product-category-product-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98324d27a972f7e375f94f676c9bbdc4334b61a70d9fa93aa396c75599466b9d
products:
  - Data 360
---
# Product Category Product DMO

The Product Category Product DMO represents assigning products to categories. For example, you can identify that a specific shoe belongs to the running category.

## Object API Name

`ssot__ProductCategoryProduct__dlm`

## Category

Other

## Primary Subject Area

Product

## Primary Key

Product Category Product ID (`ssot__Id__c`)

## Relationships

| Object                   | Field            | Cardinality      | Related Object   | Related Field       |
| ------------------------ | ---------------- | ---------------- | ---------------- | ------------------- |
| Product Category Product | Product Category | Many To One: N:1 | Product Category | Product Category ID |
| Product Category Product | Product          | Many To One: N:1 | Goods Product    | Goods Product ID    |
| Product Category Product | Product          | Many To One: N:1 | Bundle Product   | Bundle Product ID   |
| Product Category Product | Product          | Many To One: N:1 | Master Product   | Master Category ID  |

## All Fields

| Field Name                  | Field API Name                    | Description                                                                                                                                     | Data Type |
| --------------------------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Active From Date            | `ssot__ActiveFromDate__c`         | The date the catalog is available for use.                                                                                                      | dateTime  |
| Active to Date              | `ssot__ActiveToDate__c`           | The date that the catalog is unavailable.                                                                                                       | dateTime  |
| Created Date                | `ssot__CreatedDate__c`            | The record’s creation date.                                                                                                                     | dateTime  |
| Data Source                 | `ssot__DataSourceId__c`           | A reference ID to a system’s logical name that is the source of records identified by external record ID.                                       | text      |
| Data Source Object          | `ssot__DataSourceObjectId__c`     | A reference ID to an object’s logical name where a record originated, for example, a cloud storage file or another connector’s external object. | text      |
| External Record ID          | `ssot__ExternalRecordId__c`       | A reference ID to an external data source system.                                                                                               | text      |
| External Source ID          | `ssot__ExternalSourceId__c`       | A reference ID to a system that an external record ID was assigned.                                                                             | text      |
| Internal Organization       | `ssot__InternalOrganizationId__c` | A reference ID to a business unit or other internal organization that owns the business account.                                                | text      |
| Last Modified Date          | `ssot__LastModifiedDate__c`       | The date when a user last modified the record.                                                                                                  | dateTime  |
| Product                     | `ssot__ProductId__c`              | A reference ID to the product assigned to a category.                                                                                           | text      |
| Product Category            | `ssot__ProductCategoryID__c`      | A reference ID to the product category.                                                                                                         | text      |
| Product Category Product ID | `ssot__Id__c`                     | A unique ID used as the primary key for the Product Category Product DMO.                                                                       | text      |
