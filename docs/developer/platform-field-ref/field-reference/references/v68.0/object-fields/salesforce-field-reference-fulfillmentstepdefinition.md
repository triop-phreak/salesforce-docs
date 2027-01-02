---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 526f3a53254f4616df01f8d90387f7f3366fcb6981180a989ea758834f7e1698
title: FulfillmentStepDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentstepdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentstepdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f23f3578ad5d7cb42657792223b2e01e8c0bf153e1ab5226546e83ce0f64699d
products:
  - Salesforce Platform
---

# FulfillmentStepDefinition

Represents a definition of a step that must be executed during fulfillment orchestration. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfillmentStepDefinition in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssignedToId`|Assigned To ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CustomConfigParameter`|Custom Configuration Parameter|string| |255| | |
|`CustomFulfillmentScope`|Custom Fulfillment Scope|string| |255| | |
|`Description`|Description|textarea| |255| | |
|`ExecuteOnConditionData`|Execute On Condition|textarea| |131072| | |
|`ExecuteOnRuleId`|Execute On Rule ID|reference| |18| | |
|`FlowDefinitionName`|Flow Definition Name|string| |255| | |
|`Id`|Fulfillment Step Definition ID|id| |18| | |
|`IntegrationDefinitionNameId`|Integration Provider Definition ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSkipBranch`|Skip Branch|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Fulfillment Step Definition Name|string| |255| | |
|`OmniscriptName`|Omniscript Name|string| |255| | |
|`ResumeOnConditionData`|Resume On Condition|textarea| |131072| | |
|`ResumeOnRuleId`|Resume On Rule ID|reference| |18| | |
|`RunAsUserId`|User ID|reference| |18| | |
|`Scope`|Scope|picklist| |255| | |
|`StepDefinitionGroupId`|Fulfillment Step Definition Group ID|reference| |18| | |
|`StepType`|Step Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaskAllocationType`|Step Assignment Method|picklist| |255| | |
|`UsageType`|Usage Type|picklist| |255| | |

## FulfillmentStepDefinitionHistory

History for tracked fields of FulfillmentStepDefinition.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`FulfillmentStepDefinitionId`|Fulfillment Step Definition ID|reference| |18| | |
|`Id`|Fulfillment Step Definition History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

