---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72688d1e0940298a5d5f9feac857735036b55a8cede41f3328072efd12ea15c2
title: ProgramRecommendationRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-programrecommendationrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-programrecommendationrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 022fcb8a5b290ebc673dfb0b4c00e30264356b01bee817dbc27f71b068080c83
products:
  - Salesforce Platform
---

# ProgramRecommendationRule

Represents the eligibility criteria and recommendation for a program. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProgramRecommendationRule in the *Agentforce Health Developer Guide* and *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Country`|Country|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`HasActiveCommercialIns`|Active Commercial Insurance|boolean| | | | |
|`Id`|Program Recommendation Rule ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsInclusionRule`|Inclusion Rule|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaximumAge`|Maximum Age|int|3| | | |
|`MinimumAge`|Minimum Age|int|3| | | |
|`Name`|Name|string| |255| | |
|`ProgramId`|Program ID|reference| |18| | |
|`ProgramType`|Program Type|picklist| |40| | |
|`RecommendedProgramPriority`|Recommended Program Priority|int|9| | | |
|`RuleType`|Rule Type|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProgramRecommendationRuleHistory

History for tracked fields of ProgramRecommendationRule.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Program Recommendation Rule History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProgramRecommendationRuleId`|Program Recommendation Rule ID|reference| |18| | |

