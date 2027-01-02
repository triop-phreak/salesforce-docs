---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44e59c91fb71a896c2b0e6087da48113f9e33a5729e2e5ac5e19a600a7ce827b
title: AIInsightAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-aiinsightaction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-aiinsightaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b250cd5829c62578560b1c49a97a378eb29272dfe75ca644f63620e92b704fec
products:
  - Salesforce Platform
---

# AIInsightAction

Represents an Einstein prediction insight action. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AIInsightAction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_aiinsightaction.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionId`|Action ID|reference| |18| | |
|`ActionName`|Action Name|picklist| |255| | |
|`AiRecordInsightId`|AI Record Insight ID|reference| |18| | |
|`Confidence`|Confidence|double| | |4|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|AIInsightAction ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Action Type|picklist| |255| | |

