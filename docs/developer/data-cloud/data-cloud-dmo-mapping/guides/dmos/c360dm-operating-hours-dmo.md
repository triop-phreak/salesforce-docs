---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ebc9ccb9ca768432ca2b62468d1ee05496912611b3a8838b608978755293604
title: Operating Hours DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-operating-hours-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-operating-hours-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2896a5bbd6c1ce67346bbcb2d4d0d502bd9ed5571b620e4bf8d3c546da58e52
products:
  - Data 360
---
# Operating Hours DMO

The Operating Hours DMO represents the availability of a business or business function.

## Object API Name

`ssot__OperatingHours__dlm`

## Category

Other

## Primary Subject Area

## Primary Key

Email Message ID (`ssot__Id__c`)

## Relationships

| Object | Field                      | Cardinality      | Related Object  | Related Field      |
| ------ | -------------------------- | ---------------- | --------------- | ------------------ |
| Case   | Case Support Working Hours | Many To One: N:1 | Operating Hours | Operating Hours ID |

## All Fields

| Field Name            | Field API Name                    | Description                                                                                                                                                           | Data Type |
| --------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Data Source           | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object    | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| Description           | `ssot__Description__c`            | The operating hours description.                                                                                                                                      | text      |
| Friday End Time       | `ssot__Friday_EndTime__c`         | The time operating hours end on Friday.                                                                                                                               | text      |
| Friday Start Time     | `ssot__Friday_StartTime__c`       | The time operating hours start on Friday.                                                                                                                             | text      |
| Hours Type            | `ssot__HoursType__c`              | The type for the operating hours.                                                                                                                                     | text      |
| Internal Organization | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the operating hour.                                                                      | text      |
| Is Active             | `ssot__IsActive__c`               | An indicator if the operating hours are active.                                                                                                                       | text      |
| Is Default            | `ssot__IsDefault__c`              | An indicator if the operating hours are the default.                                                                                                                  | text      |
| Is Time Slots Used    | `ssot__IsTimeSlotsUsed__c`        | An indicator if the operating hours time slots are used.                                                                                                              | text      |
| Monday End Time       | `ssot__Monday_EndTime__c`         | The time operating hours end on Monday.                                                                                                                               | text      |
| Monday Start Time     | `ssot__Monday_StartTime__c`       | The time operating hours start on Monday.                                                                                                                             | text      |
| Name                  | `ssot__Name__c`                   | The name for the operating hours.                                                                                                                                     | text      |
| Operating Hours Id    | `ssot__Id__c`                     | A unique ID used as the primary key for the operating hours DMO.                                                                                                      | text      |
| Saturday End Time     | `ssot__Saturday_EndTime__c`       | The time operating hours end on Saturday.                                                                                                                             | text      |
| Saturday Start Time   | `ssot__Saturday_StartTime__c`     | The time operating hours start on Saturday.                                                                                                                           | text      |
| Sunday End Time       | `ssot__Sunday_EndTime__c`         | The time operating hours end on Sunday.                                                                                                                               | text      |
| Sunday Start Time     | `ssot__Sunday_StartTime__c`       | The time operating hours start on Sunday.                                                                                                                             | text      |
| Thursday End Time     | `ssot__Thursday_EndTime__c`       | The time operating hours end on Thursday.                                                                                                                             | text      |
| Thursday Start Time   | `ssot__Thursday_StartTime__c`     | The time operating hours start on Thursday.                                                                                                                           | text      |
| Time Zone             | `ssot__TimeZone__c`               | The timezone for the operating hours.                                                                                                                                 | text      |
| Tuesday End Time      | `ssot__Tuesday_EndTime__c`        | The time operating hours end on Tuesday.                                                                                                                              | text      |
| Tuesday Start Time    | `ssot__Tuesday_StartTime__c`      | The time operating hours start on Tuesday.                                                                                                                            | text      |
| Wednesday End Time    | `ssot__Wednesday_EndTime__c`      | The time operating hours end on Wednesday.                                                                                                                            | text      |
| Wednesday Start Time  | `ssot__Wednesday_StartTime__c`    | The time operating hours start on Wednesday.                                                                                                                          | dateTime  |
