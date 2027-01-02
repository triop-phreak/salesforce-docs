---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cf0d21b95e2e2338a6010cbe22a99d8ed7cc2c10cc2e2e0f6d69812625188ad
title: FulfillmentStepJeopardyRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentstepjeopardyrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentstepjeopardyrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39ed2d8dc80e80272136b9393ced69e4020dcf1baa727f7354eaee120b306658
products:
  - Salesforce Platform
---

# FulfillmentStepJeopardyRule

Represents the duration and tolerance for the step in the fulfillment process to allow the overall tracking of rules and risks. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfillmentStepJeopardyRule in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EstimatedDuration`|Estimated Duration|int|9| | | |
|`EstimatedDurationUnit`|Estimated Duration Unit|picklist| |255| | |
|`FlowDefinition`|Flow Definition|string| |255| | |
|`Id`|Fulfillment Step Jeopardy Rule ID|id| |18| | |
|`IntegrationDefinitionId`|Integration Provider Definition ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JeopardyThreshold`|Jeopardy Threshold|int|9| | | |
|`JeopardyThresholdUnit`|Jeopardy Threshold Unit|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`StepType`|Orchestration Step Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## FulfillmentStepJeopardyRuleHistory

History for tracked fields of FulfillmentStepJeopardyRule.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`FulfillmentStepJeopardyRuleId`|Fulfillment Step Jeopardy Rule ID|reference| |18| | |
|`Id`|Fulfillment Step Jeopardy Rule History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## FulfillmentStepJeopardyRuleShare

Sharing for FulfillmentStepJeopardyRule.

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

