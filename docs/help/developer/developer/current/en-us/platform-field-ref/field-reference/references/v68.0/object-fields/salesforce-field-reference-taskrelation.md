---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 208944e1ab3820283ea37a024c7af67f33a722520acf42018be5dca42f3bf98a
title: TaskRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-taskrelation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-taskrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a68a92285a511b7b0537c5bc4f8b6762d3d01df6ae501adf7a1542145a83bc2
products:
  - Salesforce Platform
---

# TaskRelation

Represents the relationship between a task and a lead, contacts, and other objects related to the task. If Shared Activities is enabled, this object doesn’t support triggers, workflow, or data validation rules.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [TaskRelation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_TaskRelation.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Task Relation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsWhat`|Is What|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RelationId`|Relation ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaskId`|Task ID|reference| |18| | |

