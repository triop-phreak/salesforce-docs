---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3cb4d0292fc8431c0fa1dca4c5a7622859b2bbf974a498acb302bbcde66604c2
title: ActionCadenceRuleCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actioncadencerulecondition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actioncadencerulecondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33384479b442023d56cd9c6f61a3721bf62271463e06a8889e58c9b7a53e9384
products:
  - Salesforce Platform
---

# ActionCadenceRuleCondition

Represents the logic for a branch step. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionCadenceRuleCondition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actioncadencerulecondition.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionCadenceRuleId`|Cadence Rule ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Cadence Rule Condition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Operator`|Operator|picklist| |255| | |
|`Resource`|Resource|string| |255| | |
|`RuleConditionName`|Cadence Rule Condition Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Value|string| |255| | |

