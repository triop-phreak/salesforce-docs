---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fe2da29776954d60cd1b20530e4c69da64bcc546cd60663c4e3975e67f9f9ef
title: AIInsightFeedback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-aiinsightfeedback.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-aiinsightfeedback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b66a1c92d0e283170c9a963a33f7631406df8e82cd2900e7767199b8f5a8793b
products:
  - Salesforce Platform
---

# AIInsightFeedback

Represents an Einstein prediction insight feedback. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AIInsightFeedback](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_aiinsightfeedback.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualValue`|Actual Value|string| |255| | |
|`AiFeedback`|AI Insight Feedback|picklist| |255| | |
|`AiInsightFeedbackType`|AI Insight Feedback Type|picklist| |255| | |
|`AiRecordInsightId`|AI Record Insight ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|AI Insight Feedback ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Rank`|Rank|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ValueId`|AI Insight Value ID or AI Insight Action ID|reference| |18| | |

