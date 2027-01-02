---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5958e405dc009cc0ade48a8eb4f9a59ec78d8a36fd65555dcc0e3c2245fc9e8b
title: Loyalty Journal Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-loyalty-journal-type-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-loyalty-journal-type-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1fbd4204ac060a5d7b033a0db0c9a6724833a1d1fe1f9aa295934ec76147c21
products:
  - Data 360
---
# Loyalty Journal Type DMO

The Loyalty Journal Type DMO represents the type of loyalty journal, such as accrual, redemption, signup, or expiration.

## Object API Name

`ssot__LoyaltyJournalType__dlm`

## Category

Other

## Primary Subject Area

Loyalty

## Primary Key

Loyalty Journal Type ID (`ssot__Id__c`)

## Relationships

| Object                      | Field                   | Cardinality      | Related Object       | Related Field           |
| --------------------------- | ----------------------- | ---------------- | -------------------- | ----------------------- |
| Loyalty Journal Subtype     | Loyalty Journal Type ID | Many To One: N:1 | Loyalty Journal Type | Loyalty Journal Type ID |
| Loyalty Transaction Journal | Loyalty Journal Type    | Many To One: N:1 | Loyalty Journal Type | Loyalty Journal Type ID |

## All Fields

| Field Name              | Field API Name                    | Description                                                                                                                                                           | Data Type |
| ----------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Created Date            | `ssot__CreatedDate__c`            | The date when a record was created.                                                                                                                                   | dateTime  |
| Data Source             | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object      | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| External Record ID      | `ssot__ExternalRecordId__c`       | A reference ID to an external data source system.                                                                                                                     | text      |
| External Source ID      | `ssot__ExternalSourceId__c`       | A reference ID for the system in which the external record ID was assigned.                                                                                           | text      |
| Internal Organization   | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the business account.                                                                    | text      |
| Last Modified Date      | `ssot__LastModifiedDate__c`       | The date when a user last modified the record.                                                                                                                        | dateTime  |
| Loyalty Journal Type ID | `ssot__Id__c`                     | A unique ID used as primary key for the Loyalty Journal Type DMO.                                                                                                     | text      |
| Name                    | `ssot__Name__c`                   | The names of the loyalty transaction journal, for example, accrual, redemption, or signup.                                                                            | text      |
