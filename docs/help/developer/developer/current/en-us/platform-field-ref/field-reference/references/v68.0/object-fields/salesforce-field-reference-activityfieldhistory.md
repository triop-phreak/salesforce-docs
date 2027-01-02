---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04211489fb5b2fdb534e3e9bda97c13cbc0b4124f04ff727618129dffaef0021
title: ActivityFieldHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-activityfieldhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-activityfieldhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d934851b4421e138a6a71e63f1d23db25fdc5a0d7fd681e5796199a1a709eb5a
products:
  - Salesforce Platform
---

# ActivityFieldHistory

Represents a change in a field value for a tracked object or field. This object is a big object. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActivityFieldHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_activityfieldhistory.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivityId`|Task or Event ID|reference| |18| | |
|`ChangedById`|User ID|reference| |18| | |
|`ChangedDate`|Changed Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Data Type|picklist| |255| | |
|`FieldName`|Field|string| |120| | |
|`Id`|Entity History ID|id| |18| | |
|`IsDataAvailable`|Data Available|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NewValueDateTime`|New Date|datetime| | | | |
|`NewValueNumber`|New Number Val|double| | |18|0|
|`NewValueText`|New String Val|string| |4000| | |
|`OldValueDateTime`|Old Date|datetime| | | | |
|`OldValueNumber`|Old Number Val|double| | |18|0|
|`OldValueText`|Old String Val|string| |4000| | |
|`Operation`|Change Operation|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

