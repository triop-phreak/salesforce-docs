---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d510a60c8921c489a76b227e9e194512cbe14329a6e2eb187997ce11028a730
title: Communication Subscription Timing DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-communication-subscription-timing-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-communication-subscription-timing-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fe299814ab1a2a9b2aa2a6d1ebfd825f683136b909be0c46ad347967cdea8a4
products:
  - Data 360
---
# Communication Subscription Timing DMO

The Communication Subscription Timing DMO represents a customer's timing preferences for receiving a communication subscription.

## Object API Name

`ssot__CommunicationSubscriptionTiming__dlm`

## Category

Other

## Primary Subject Area

Privacy

## Primary Key

Communication Subscription Timing ID (`ssot__Id__c`)

## Relationships

| Object                            | Field                              | Cardinality      | Related Object                     | Related Field                         |
| --------------------------------- | ---------------------------------- | ---------------- | ---------------------------------- | ------------------------------------- |
| Communication Subscription Timing | Communication Subscription Consent | Many To One: N:1 | Communication Subscription Consent | Communication Subscription Consent ID |

## All Fields

| Field Name                           | Field API Name                                | Description                                                                                                                                                                  | Data Type |
| ------------------------------------ | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Communication Subscription Consent   | `ssot__CommunicationSubscriptionConsentId__c` | A reference ID to preferences for one engagement channel on one communication subscription (channel) created by a care coordinator or patient.                               | text      |
| Communication Subscription Timing ID | `ssot__Id__c`                                 | A unique ID used as primary key for the Communication Subscription Timing DMO.                                                                                               | text      |
| Data Source                          | `ssot__DataSourceId__c`                       | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                             | text      |
| Data Source Object                   | `ssot__DataSourceObjectId__c`                 | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object.        | text      |
| External Record ID                   | `ssot__ExternalRecordId__c`                   | A reference ID to an external data source system.                                                                                                                            | text      |
| External Source ID                   | `ssot__ExternalSourceId__c`                   | A reference ID to system that External Record ID was assigned.                                                                                                               | text      |
| Internal Organization                | `ssot__InternalOrganizationId__c`             | A reference ID to the business unit or other internal organization that owns the business account.                                                                           | text      |
| Offset                               | `ssot__Offset__c`                             | When a communication subscription occurs based on the unit of measure, for example, if UOM is "day of week" and offset is "1", communication subscriptions occur on Mondays. | text      |
| Preferred Time End                   | `ssot__PreferredEndTime__c`                   | The user’s preferred end time to stop sending communications.                                                                                                                | dateTime  |
| Preferred Time Start                 | `ssot__PreferredStartTime__c`                 | The user’s preferred start time for sending communications.                                                                                                                  | dateTime  |
| Preferred Time Zone                  | `ssot__PreferredTimeZoneId__c`                | A reference ID to range of longitudes where common standard time is used.                                                                                                    | text      |
| Time UOM                             | `ssot__TimeUOM__c`                            | A reference ID to unit of measure (time) used in communication subscription, for example hours or days.                                                                      | text      |
