---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 830cccac21b49e85a9e61de4ccb683c62b2d3afa0400342d9d5e0186cdfffd96
title: TaskWhoRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-taskwhorelation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-taskwhorelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7dcaa41a1b2313a4dad1439dd77cafdf55b7f075e814c0a232c8561c254d963
products:
  - Salesforce Platform
---

# TaskWhoRelation

Represents the relationship between a task and a lead or contacts. 

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TaskWhoRelation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_TaskWhoRelation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Task Relation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RelationId`|Relation ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaskId`|Task ID|reference| |18| | |
|`Type`|Type|string| |50| | |

