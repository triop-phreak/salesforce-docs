---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 393615f742e2e9728169b6108ddd7433b7aed3274f1f2174c00dd50cb86606bf
title: FulfillmentStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentstep.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentstep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42285a75d97871f899fcbec800402b670f0ad4994710753e307cda15922a9421
products:
  - Salesforce Platform
---

# FulfillmentStep

Represents a task that's required to perform a certain action as part of order fulfillment. This task can be manual or automated. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfillmentStep in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualCompletionDate`|Actual Completion Time|datetime| | | | |
|`ActualStartDate`|Actual Start Time|datetime| | | | |
|`AssignedToId`|Assigned To ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CustomConfigParameter`|Custom Configuration Parameter|string| |255| | |
|`ExecuteOnRuleId`|Execute On Rule ID|reference| |18| | |
|`ExecutionMessage`|Execution Message|string| |255| | |
|`FalloutQueueId`|Group ID|reference| |18| | |
|`FlowDefinitionName`|Flow Definition Name|string| |255| | |
|`FlowInterviewId`|Flow Interview ID|reference| |18| | |
|`FulfillmentPlanId`|Fulfillment Plan ID|reference| |18| | |
|`FulfillmentStepDefinitionId`|Fulfillment Step Definition ID|reference| |18| | |
|`Id`|Fulfillment Step ID|id| |18| | |
|`IntegrationDefinitionNameId`|Integration Provider Definition ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSkipBranch`|Skip Branch|boolean| | | | |
|`IsVisibleByExternalUsers`|Visible By External Users|boolean| | | | |
|`JeopardyStatus`|Jeopardy Status|string| |40| | |
|`JeopardyThreshold`|Jeopardy Threshold|int|9| | | |
|`JeopardyThresholdUnit`|Jeopardy Threshold Unit|picklist| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Fulfillment Step Name|string| |255| | |
|`NextEarliestRunTime`|Next Earliest Run Time|datetime| | | | |
|`OmniscriptName`|Omniscript Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PlannedCompletionDate`|Expected Completion Time|datetime| | | | |
|`PlannedStartDate`|Expected Start Time|datetime| | | | |
|`ResumeOnRuleId`|Resume On Rule ID|reference| |18| | |
|`RetryAttempts`|Retry Attempts|int|9| | | |
|`RunAsUserId`|User ID|reference| |18| | |
|`ScopeIdentifierText`|Scope Identifier|string| |255| | |
|`State`|State|picklist| |255| | |
|`StepDefIdentifier`|Step Definition Identifier|string| |255| | |
|`StepType`|Step Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaskAllocationType`|Step Assignment Method|picklist| |255| | |
|`TaskId`|Activity ID|reference| |18| | |
|`UsageType`|Usage Type|picklist| |255| | |

## FulfillmentStepHistory

History for tracked fields of FulfillmentStep.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`FulfillmentStepId`|Fulfillment Step ID|reference| |18| | |
|`Id`|Fulfillment Step History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## FulfillmentStepShare

Sharing for FulfillmentStep.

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

