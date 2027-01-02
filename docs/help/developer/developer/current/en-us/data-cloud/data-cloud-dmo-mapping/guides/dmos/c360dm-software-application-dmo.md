---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75bf6420857a18b0259b7bd6d457175e0d4f11a89bc48c5d2fa6bb2d9af1a376
title: Software Application DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-software-application-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-software-application-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a29ca95fa715073f80414eff3f090bfa3c383834bbade2f13cc0150459f4fb2
products:
  - Data 360
---
# Software Application DMO

The Software Application DMO represents a program or group of programs designed for end users, such as a shopping application, and the associated permission settings.

## Object API Name

`ssot__SoftwareApplication__dlm`

## Category

Other

## Primary Subject Area

Software Application

## Primary Key

Software Application ID (`ssot__Id__c`)

## Relationships

| Object                        | Field                | Cardinality      | Related Object       | Related Field           |
| ----------------------------- | -------------------- | ---------------- | -------------------- | ----------------------- |
| Contact Point App             | Software Application | Many To One: N:1 | Software Application | Software Application ID |
| Device Application Engagement | Software Application | Many To One: N:1 | Software Application | Software Application ID |
| Software Application          | Product              | Many To One: N:1 | Goods Product        | Goods Product ID        |
| Software Application          | Product              | Many To One: N:1 | Bundle Product       | Bundle Product ID       |
| Software Application          | Product              | Many To One: N:1 | Master Product       | Master Product ID       |

## All Fields

| Field Name                | Field API Name                     | Description                                                                                                                                                           | Data Type |
| ------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Data Source               | `ssot__DataSourceId__c`            | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object        | `ssot__DataSourceObjectId__c`      | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| Internal Organization     | `ssot__InternalOrganizationId__c`  | A reference ID to the business unit or other internal organization that owns the data record.                                                                         | text      |
| Product                   | `ssot__ProductId__c`               | A reference ID to the associated product.                                                                                                                             | text      |
| Provider Token            | `ssot__ProviderTokenText__c`       | The token of the software provider.                                                                                                                                   | text      |
| Software Application ID   | `ssot__ID__c`                      | A unique ID used as primary key for Sales Order DMO.                                                                                                                  | text      |
| Software Application Name | `ssot__SoftwareApplicationName__c` | The name of the application.                                                                                                                                          | text      |
