---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 476b6dff440483b728c66da517ef67d997b903d212f16d13d39cd5c8a1b0e25f
title: Communication Subscription Channel Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-communication-subscription-channel-type-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-communication-subscription-channel-type-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c60d65b6eeda38ffab0dff2ef9d5dd30f7870e678b019ad1f900cdde09230546
products:
  - Data 360
---
# Communication Subscription Channel Type DMO

The Communication Subscription Channel Type DMO represents the engagement channel where a customer can be contacted for a communication subscription.

## Object API Name

`ssot__CommunicationSubscriptionChannelType__dlm`

## Category

Other

## Primary Subject Area

Privacy

## Primary Key

Communication Subscription Channel Type ID (`ssot__Id__c`)

## Relationships

| Object                                  | Field                         | Cardinality      | Related Object             | Related Field                 |
| --------------------------------------- | ----------------------------- | ---------------- | -------------------------- | ----------------------------- |
| Communication Subscription Channel Type | Communication Subscription ID | Many To One: N:1 | Communication Subscription | Communication Subscription ID |

## All Fields

| Field Name                                 | Field API Name                         | Description                                                                                                                                                           | Data Type |
| ------------------------------------------ | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Communication Subscription Channel Type ID | `ssot__Id__c`                          | A unique ID used as primary key for the Communication Subscription Channel Type DMO.                                                                                  | text      |
| Communication Subscription ID              | `ssot__CommunicationSubscriptionId__c` | A reference ID to customer’s subscription preferences for a specific communication.                                                                                   | text      |
| Data Source                                | `ssot__DataSourceId__c`                | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object                         | `ssot__DataSourceObjectId__c`          | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| Engagement Channel Type                    | `ssot__EngagementChannelTypeId__c`     | A reference ID to channel type by which message can be delivered, for example email, phone call, SMS message, or TV advertisement.                                    | text      |
| External Record ID                         | `ssot__ExternalRecordId__c`            | A reference ID for an external data source system.                                                                                                                    | text      |
| External Source ID                         | `ssot__ExternalSourceId__c`            | A reference ID for the system in which the external record ID was assigned.                                                                                           | text      |
| Internal Organization                      | `ssot__InternalOrganizationId__c`      | A reference ID to the business unit or other internal organization that owns the data record.                                                                         | text      |
