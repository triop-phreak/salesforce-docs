---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce5ef842585b4412a21702e0711088e2b73c956334949669d6e4786ebb066b3b
title: FulfillmentFalloutRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentfalloutrule.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentfalloutrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53f3280c7016d9b0683eba4bf405cfe82c3790bdd117bb70a89dfb54155b0b2f
products:
  - Salesforce Platform
---

# FulfillmentFalloutRule

Represents the fulfillment fallout handling rule. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfillmentFalloutRule in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ErrorCode`|Error Code|string| |255| | |
|`FalloutQueueId`|Group ID|reference| |18| | |
|`FlowDefinitionName`|Flow Definition Name|string| |80| | |
|`Id`|Fulfillment Fallout Rule ID|id| |18| | |
|`IntegrationDefinitionId`|Integration Provider Definition ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RetriesAllowed`|Retries Allowed|int|9| | | |
|`RetryIntervals`|Retry Intervals (in Minutes)|string| |255| | |
|`RetryPolicy`|Retry Policy|picklist| |255| | |
|`StepType`|Fulfillment Step Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## FulfillmentFalloutRuleHistory

History for tracked fields of FulfillmentFalloutRule.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`FulfillmentFalloutRuleId`|Fulfillment Fallout Rule ID|reference| |18| | |
|`Id`|Fulfillment Fallout Rule History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## FulfillmentFalloutRuleShare

Sharing for FulfillmentFalloutRule.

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

