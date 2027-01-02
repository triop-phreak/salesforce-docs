---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80554a8ee5e38b6aeefa7392fc2a8e8c177f27634dcb4bf10c235cbd52bb6204
title: FlowOrchestrationStepInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-floworchestrationstepinstance.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-floworchestrationstepinstance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 222c22628216c9d5916bf4fbed9e74a793c7dbc7632f6d814680889d8d5dfa97
products:
  - Salesforce Platform
---

# FlowOrchestrationStepInstance

Represents a run-time instance of a step in a run-time instance of a stage of a run-time instance of an orchestration. This read-only object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowOrchestrationStepInstance](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_floworchestrationstepinstance.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |32000| | |
|`Id`|Orchestration Step Run ID|id| |18| | |
|`InProgressStepOutputs`|In-Progress Step Outputs|textarea| |100000| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Label`|Label|string| |80| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OrchestrationInstanceId`|Orchestration Run ID|reference| |18| | |
|`OrchestrationName`|Orchestration Developer Name|string| |80| | |
|`OrchestrationStageName`|Orchestration Stage Run Name|string| |80| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RelatedRecord`|Context Record ID|string| |40| | |
|`StageInstanceId`|Orchestration Stage Run ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`StepType`|Step Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## FlowOrchestrationStepInstanceShare

Sharing for FlowOrchestrationStepInstance.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

