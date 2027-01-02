---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15a16166c534939ea6d8835f7b7655cd5986d99201f18f547731072194b8826b
title: CarePlanTemplateGoal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-careplantemplategoal.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-careplantemplategoal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf7b2daa95fb8e84c8d8d8bc9355226d12fb60885ec0dd1443494372bda7c041
products:
  - Salesforce Platform
---

# CarePlanTemplateGoal

Represents a junction between a care plan template and a goal definition. This object stores the goal details of a care plan template. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CarePlanTemplateGoal in the *Agentforce Health Developer Guide*, *Case Management Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CarePlanTemplateId`|Care Plan Template ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`GoalDefinitionId`|Goal Definition ID|reference| |18| | |
|`Id`|Care Plan Template Goal ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Priority`|Priority|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## CarePlanTemplateGoalHistory

History for tracked fields of CarePlanTemplateGoal.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CarePlanTemplateGoalId`|Care Plan Template Goal ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Plan Template Goal History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

