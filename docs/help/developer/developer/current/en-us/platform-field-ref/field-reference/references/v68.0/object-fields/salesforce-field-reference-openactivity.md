---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bfe75c40c23c96a1f07dde5b0d887c233f026cd1309913f430c4c00363e2bd6
title: OpenActivity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-openactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-openactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dd654b413392fd6cfb5bff06b069fc83b7a0ba3ea8f81187f79f1256c5f80ef
products:
  - Salesforce Platform
---

# OpenActivity

This read-only object is displayed in a related list of open activities—future events and open tasks—related to an object. It includes activities for all contacts related to the object. OpenActivity fields for phone calls are only available if your organization uses Salesforce CRM Call Center.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OpenActivity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_openactivity.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ActivityDate`|Date|date| | | | |
|`ActivityDateTime`|Time|datetime| | | | |
|`ActivitySubtype`|Activity Subtype|picklist| |40| | |
|`ActivityType`|Type|picklist| |40| | |
|`AlternateDetailId`|Email Message ID|reference| |18| | |
|`CallDisposition`|Call Result|string| |255| | |
|`CallDurationInSeconds`|Call Duration|int|8| | | |
|`CallObject`|Call Object Identifier|string| |255| | |
|`CallType`|Call Type|picklist| |40| | |
|`CompletedDateTime`|Completed Date/Time|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Comments|textarea| |32000| | |
|`DurationInMinutes`|Duration|int|9| | | |
|`EndDateTime`|End|datetime| | | | |
|`Id`|Activity ID|id| |18| | |
|`IsAllDayEvent`|All-Day Event|boolean| | | | |
|`IsClosed`|Closed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsHighPriority`|High Priority|boolean| | | | |
|`IsReminderSet`|Reminder Set|boolean| | | | |
|`IsTask`|Task|boolean| | | | |
|`IsVisibleInSelfService`|Public|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Location`|Location|string| |80| | |
|`OwnerId`|Assigned To ID|reference| |18| | |
|`Priority`|Priority|picklist| |20| | |
|`ReminderDateTime`|Reminder Date/Time|datetime| | | | |
|`StartDateTime`|Start|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`Subject`|Subject|combobox| |80| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WhatId`|Related To ID|reference| |18| | |
|`WhoId`|Name ID|reference| |18| | |

