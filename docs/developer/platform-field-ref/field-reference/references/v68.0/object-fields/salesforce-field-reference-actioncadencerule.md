---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04ba6da04f57c53f4376500f7d3636d528719f7fc469b1ecb0b47135a52e1939
title: ActionCadenceRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actioncadencerule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actioncadencerule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ec6cb66580c8f4a819234c3719177cdd7e1a2c3f4210b48ecde2878466419db
products:
  - Salesforce Platform
---

# ActionCadenceRule

Represents the logic that a branch step uses to determine which branch an action cadence tracker follows in an action cadence. Use ActionCadenceRule to learn about a branch step, including its logic and what the next step is. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionCadenceRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actioncadencerule.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionCadenceStepId`|Cadence Step ID|reference| |18| | |
|`ConditionLogic`|Condition Logic|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`GlobalEventType`|Global Event Type|string| |25| | |
|`GraphState`|Graph State|picklist| |255| | |
|`Id`|Cadence Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OutcomeNextStepName`|Outcome Next Step Name|string| |255| | |
|`ParentRuleName`|Parent Rule Name|string| |255| | |
|`RuleName`|Cadence Rule Name|string| |255| | |
|`RuleType`|Rule Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

