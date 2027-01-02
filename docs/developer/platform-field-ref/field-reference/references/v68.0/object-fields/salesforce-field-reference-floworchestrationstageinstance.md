---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 990260a0856a328db374ff339b7829383f950bfb4b3b79404a8af813116388c1
title: FlowOrchestrationStageInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-floworchestrationstageinstance.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-floworchestrationstageinstance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f04958e323f9902181fe08c3926932aeca62313d520636a4c3f3771f276f67ac
products:
  - Salesforce Platform
---

# FlowOrchestrationStageInstance

Represents a run-time instance of a stage in a run-time instance of an orchestration. This read-only object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowOrchestrationStageInstance](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_floworchestrationstageinstance.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Orchestration Stage Run ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Label`|Label|string| |80| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OrchestrationInstanceId`|Orchestration Run ID|reference| |18| | |
|`OrchestrationName`|Orchestration Developer Name|string| |80| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Position`|Position|int|9| | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## FlowOrchestrationStageInstanceShare

Sharing for FlowOrchestrationStageInstance.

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

