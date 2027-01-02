---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3e76aa387b373b98e63c6f56d22a950fac20ca27fd7c9e5628a31ea47a3a5f4
title: ConsumptionScheduleHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-consumptionschedulehistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-consumptionschedulehistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d81dbc9959520c9b66ca0b74c7cc2eca55c52cc59b39e5745f7d60e36408188f
products:
  - Salesforce Platform
---

# ConsumptionScheduleHistory

History for tracked fields of ConsumptionSchedule.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConsumptionScheduleId`|Consumption Schedule ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Consumption Schedule History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

