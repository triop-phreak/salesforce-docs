---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c0e200af878c322e1d91929e7d0a62877ce5eac07b2e30af0e1fd42c8bf7579
title: FlowOrchestrationInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-floworchestrationinstance.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-floworchestrationinstance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3aab15eb2cd824d5e30e3564dab860071387dfaac9a7d0e9259cbb7ccb434429
products:
  - Salesforce Platform
---

# FlowOrchestrationInstance

Represents a run-time instance of an orchestration. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowOrchestrationInstance](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_floworchestrationinstance.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuxiliaryTriggeringRecord`|Auxiliary Triggering Record|string| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CurrentStage`|Current Stage|string| |100| | |
|`Duration`|Duration|long|18| | | |
|`FlowDefinitionVersionName`|Flow Definition Version Name|picklist| |255| | |
|`FlowType`|Flow Type|picklist| |255| | |
|`Id`|Orchestration Run ID|id| |18| | |
|`InterviewId`|Interview ID|reference| |18| | |
|`IsDebugRun`|Debug Run|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OrchestrationDeveloperName`|Orchestration Developer Name|string| |80| | |
|`OrchestrationLabel`|Orchestration Name|string| |255| | |
|`OrchestrationName`|Orchestration Developer Name|string| |80| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TriggeringRecord`|Triggering Record ID|string| |40| | |
|`TriggeringRecordType`|Triggering Record Type|string| |40| | |

## FlowOrchestrationInstanceShare

Sharing for FlowOrchestrationInstance.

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

