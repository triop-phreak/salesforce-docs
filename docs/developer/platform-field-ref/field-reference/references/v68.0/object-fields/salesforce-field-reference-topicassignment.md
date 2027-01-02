---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9151473f1a07a794b1a8f0ae3b640d5489d9abf1dfde218663fa9fea3d71ba15
title: TopicAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-topicassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-topicassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56e7cdc59f0bec1e63402ff06f2af11ba474d719e215c890f0b8bcce388b8bd7
products:
  - Salesforce Platform
---

# TopicAssignment

Represents the assignment of a topic to a specific feed item, record, or file. This object is available in API version 28.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TopicAssignment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_topicassignment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EntityId`|Entity ID|reference| |18| | |
|`EntityKeyPrefix`|Record Key Prefix|string| |3| | |
|`EntityType`|Object Type|string| |80| | |
|`Id`|Topic Assignment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NetworkId`|Network ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TopicId`|Topic ID|reference| |18| | |

