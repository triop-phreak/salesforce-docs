---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd4f6851d652737e46ae18b540412e548923302da2d8b6a2e03b04796f45adc9
title: AIInsightReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-aiinsightreason.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-aiinsightreason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11b3508475318a750bef4c93dca1d8351df77b37c7f7b1da174c72ae7a81f23e
products:
  - Salesforce Platform
---

# AIInsightReason

Represents an Einstein prediction insight reason. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AIInsightReason](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_aiinsightreason.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AiInsightValueId`|AI Insight Value ID|reference| |18| | |
|`Contribution`|Contribution|double| | |4|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FeatureType`|Feature Type|picklist| |255| | |
|`FeatureValue`|Feature Value|string| |255| | |
|`FieldName`|Field Name|string| |255| | |
|`FieldValue`|Field Value|string| |255| | |
|`Id`|AI Insight Reason ID|id| |18| | |
|`Intensity`|Intensity|double| | |4|2|
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Operator`|Operator|picklist| |255| | |
|`ReasonLabelKey`|Reason Label Key|string| |255| | |
|`RelatedInsightReasonId`|AI Insight Reason ID|reference| |18| | |
|`SortOrder`|Sort Order|int|8| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Variance`|Variance|double| | |4|2|

