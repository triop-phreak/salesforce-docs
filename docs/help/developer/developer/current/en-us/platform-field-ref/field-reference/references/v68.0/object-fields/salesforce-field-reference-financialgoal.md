---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 716c7c55c1fff4462325699e9886a519c84476a9533590850796c4300f1c5dd1
title: FinancialGoal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-financialgoal.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-financialgoal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a898f90bc9808ca22bcfd538fc33a8fef629a5925b4a8effb12ca79f7878d326
products:
  - Salesforce Platform
---

# FinancialGoal

This Financial Goal object is a standard Salesforce object. It represents a financial goal for a person account. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FinancialGoal in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualAmount`|Actual Amount|currency| | |18|0|
|`Category`|Category|picklist| |40| | |
|`CompletionDate`|Completion Date|date| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`EstimatedSuccessPercent`|Estimated Success Percent|percent| | |3|0|
|`FinancialPlanId`|Financial Plan ID|reference| |18| | |
|`Frequency`|Withdrawal Frequency|picklist| |40| | |
|`Id`|Financial Goal ID|id| |18| | |
|`InitialAmount`|Initial Amount|currency| | |18|0|
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Priority`|Priority|picklist| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetAmount`|Target Amount|currency| | |18|0|
|`TargetDate`|Target Date|date| | | | |
|`Type`|Type|picklist| |40| | |

## FinancialGoalHistory

History for tracked fields of FinancialGoal.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`FinancialGoalId`|Financial Goal ID|reference| |18| | |
|`Id`|Financial Goal ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## FinancialGoalShare

Sharing for FinancialGoal.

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

