---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c73ffb6122cfa20522d98fbef4ad340e2a412f17230c0fed0d944a80adcef087
title: AIInsightValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-aiinsightvalue.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-aiinsightvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 218fe9bcd5f705fdf72e8d611c45dc5d21aec3b8023f698bd5fdd5637070dd89
products:
  - Salesforce Platform
---

# AIInsightValue

Represents an Einstein prediction insight value. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AIInsightValue](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_aiinsightvalue.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AiInsightActionId`|AIInsightAction ID|reference| |18| | |
|`AiRecordInsightId`|AI Record Insight ID|reference| |18| | |
|`Confidence`|Confidence|double| | |5|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Field`|Field|picklist| |255| | |
|`FieldValueLowerBound`|Field Value Lower Bound|textarea| |131072| | |
|`FieldValueUpperBound`|Field Value Upper Bound|textarea| |131072| | |
|`Id`|AI Insight Value ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SobjectLookupValueId`|sObject Lookup Value ID|reference| |18| | |
|`SobjectType`|sObject Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Value|textarea| |131072| | |
|`ValueType`|Value Type|picklist| |255| | |

