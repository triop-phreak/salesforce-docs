---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52146a32415f6458b0205029353176ddb3a1120434fa7ecc59a568bd71a90415
title: AIRecordInsight
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-airecordinsight.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-airecordinsight.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dee28dce57c72c929ef21c8c4eee78b0d277437351b961c3565f13275309bfed
products:
  - Salesforce Platform
---

# AIRecordInsight

Represents an Einstein prediction insight. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AIRecordInsight](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_airecordinsight.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AiApplicationId`|AI Application ID|reference| |18| | |
|`Confidence`|Confidence|double| | |4|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|AI Record Insight ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MlPredictionDefinitionId`|ML Prediction Definition ID|reference| |18| | |
|`ModelId`|AI Model ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`PredictionField`|Prediction Field|string| |250| | |
|`RunGuid`|Run GUID|string| |250| | |
|`RunStartTime`|Run Start Time|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetField`|Target Field|picklist| |255| | |
|`TargetId`|Target ID|reference| |18| | |
|`TargetSobjectType`|Target sObject Type|picklist| |255| | |
|`Type`|Type|picklist| |255| | |
|`ValidUntil`|Valid Until|datetime| | | | |

