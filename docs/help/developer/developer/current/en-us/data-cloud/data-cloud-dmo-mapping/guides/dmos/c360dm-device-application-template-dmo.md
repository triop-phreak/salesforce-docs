---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: baf6d7fec3f6ac22fe9e875764868e8d5623194f39501cc8aab4e856d6a048c1
title: Device Application Template DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-device-application-template-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-device-application-template-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a9a94c199ba38b4d45d8cc4585afa8357f4ece27843c3101ae86de449cce45f
products:
  - Data 360
---
# Device Application Template DMO

The Device Application Template DMO represents a reusable standard format for applications to exchange information between devices.

## Object API Name

`ssot__DeviceApplicationTemplate__dlm`

## Category

Other

## Primary Subject Area

Engagement

## Primary Key

Device Application Template ID (`ssot__Id__c`)

## Relationships

| Object                        | Field            | Cardinality       | Related Object              | Related Field                  |
| ----------------------------- | ---------------- | ----------------- | --------------------------- | ------------------------------ |
| Device Application Engagement | Engagement Asset | Many To One (N:1) | Device Application Template | Device Application Template ID |
| Email Engagement              | Engagement Asset | Many To One (N:1) | Device Application Template | Device Application Template ID |
| Message Engagement            | Engagement Asset | Many To One (N:1) | Device Application Template | Device Application Template ID |

## All Fields

| Field Name                      | Field API Name                              | Description                                                                                                                                                           | Data Type |
| ------------------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Created Date                    | `ssot__CreatedDate__c`                      | The date the record was created.                                                                                                                                      | dateTime  |
| Data Source                     | `ssot__DataSourceId__c`                     | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object              | `ssot__DataSourceObjectId__c`               | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| Device Application Template ID  | `ssot__Id__c`                               | A unique ID used as primary key for Device Application Template DMO.                                                                                                  | text      |
| Device ApplicationTemplate Body | `ssot__DeviceApplicationTemplateBodyTxt__c` | The text representation of device application message.                                                                                                                | text      |
| Engagement Asset Number         | `ssot__EngagementAssetNbr__c`               | A user-facing number to identify the engagement asset.                                                                                                                | text      |
| Engagement Asset Type           | `ssot__EngagementAssetTypeId__c`            | A reference ID to type of engagement asset, for example an email or phone template.                                                                                   | text      |
| Engagement Message Type         | `ssot__EngagementMessageTypeId__c`          | A reference ID to type of engagement message, for example outbound, location entry, or beacon.                                                                        | text      |
| External Record ID              | `ssot__ExternalRecordId__c`                 | A reference ID for an external data source system.                                                                                                                    | text      |
| External Source ID              | `ssot__ExternalSourceId__c`                 | A reference ID for the system in which the external record ID was assigned.                                                                                           | text      |
| Internal Organization           | `ssot__InternalOrganizationId__c`           | A reference ID to business unit or other internal organization that owns business account.                                                                            | text      |
| Last Modified Date              | `ssot__LastModifiedDate__c`                 | The date when a user last modified the record.                                                                                                                        | dateTime  |
| Message Format Type             | `ssot__MessageFormatTypeId__c`              | A reference ID to type of asset or template format, for example a landing page or application alert.                                                                  | text      |
| Parent Engagement Asset         | `ssot__ParentEngagementAssetId__c`          | A reference ID for primary engagement asset. This relationship enables engagement asset hierarchies.                                                                  | text      |
