---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 559adaff5de5841ff833311dcb75ed79cfece2d27150ec7e0cc3fa7e9d3549b4
title: ShiftAllocationRequestHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-shiftallocationrequesthistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-shiftallocationrequesthistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7be8d26caf0db4bd1da551d3c1f4e3ae9606c068ba582bc8c0b048938938aee7
products:
  - Salesforce Platform
---

# ShiftAllocationRequestHistory

History for tracked fields of ShiftAllocationRequest.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Shift Allocation Request History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ShiftAllocationRequestId`|Shift Allocation Request ID|reference| |18| | |

