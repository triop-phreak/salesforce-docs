---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8630270deb3959d92c73601514e187ffe37e3cd2264ac93b7ac203324510a35
title: Sales Store DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-sales-store-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-sales-store-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a3abdd87b551d57bb13dcea47f8c40439b2638a55300cdc51f5d928b8d87a09
products:
  - Data 360
---
# Sales Store DMO

The Sales Store DMO represents a retail establishment where items are sold to the public.

## Object API Name

`ssot__SalesStore__dlm`

## Category

Other

## Primary Subject Area

Sales Order

## Primary Key

Sales Store ID (`ssot__Id__c`)

## Relationships

| Object      | Field       | Cardinality      | Related Object | Related Field  |
| ----------- | ----------- | ---------------- | -------------- | -------------- |
| Sales Order | Sales Store | Many To One: N:1 | Sales Store    | Sales Store ID |

## All Fields

| Field Name            | Field API Name                    | Description                                                                                                                                                           | Data Type |
| --------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Created Date          | `ssot__CreatedDate__c`            | The date a record was created.                                                                                                                                        | dateTime  |
| Data Source           | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object    | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| External Record ID    | `ssot__ExternalRecordId__c`       | A reference ID for external data source record.                                                                                                                       | text      |
| External Source ID    | `ssot__ExternalSourceId__c`       | A reference ID for the system in which the external record ID was assigned.                                                                                           | text      |
| Internal Organization | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the data record.                                                                         | text      |
| Last Modified Date    | `ssot__LastModifiedDate__c`       | The date when a user last modified the record.                                                                                                                        | dateTime  |
| Name                  | `ssot__Name__c`                   | The store name.                                                                                                                                                       | text      |
| Sales Store ID        | `ssot__Id__c`                     | A unique ID used as primary key for Sales Order DMO.                                                                                                                  | text      |
