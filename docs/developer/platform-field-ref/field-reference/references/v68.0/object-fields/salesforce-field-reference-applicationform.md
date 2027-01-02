---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16014413cb21b1bf839d2306e8e02f3676033f1882009570f66f74a720e7feae
title: ApplicationForm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-applicationform.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-applicationform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b812246fc9e89bc4bf401a031144532ae0931b69988ef15906ddbd224255fc4e
products:
  - Salesforce Platform
---

# ApplicationForm

Represents the high level information of a submitted application. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ApplicationForm in the *Developer Guide* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`Address`|Address|address| | | | |
|`ApplicationCategory`|Application Category|picklist| |40| | |
|`ApplicationStatus`|Application Status|picklist| |40| | |
|`ApplicationSummary`|Application Summary|textarea| |32000| | |
|`ApprovalDate`|Approval Date|datetime| | | | |
|`BudgetId`|Budget ID|reference| |18| | |
|`BusinessTypeId`|Business Type ID|reference| |18| | |
|`City`|City|string| |40| | |
|`CompletionDate`|Completion Date|date| | | | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DueDate`|Due Date|date| | | | |
|`GeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`Id`|Application Form ID|id| |18| | |
|`IntakeChannelType`|Intake Channel Type|picklist| |40| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsReturned`|Returned|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Latitude`|Latitude|double| | |18|15|
|`LeadId`|Lead ID|reference| |18| | |
|`Longitude`|Longitude|double| | |18|15|
|`Name`|Name|string| |255| | |
|`OpportunityId`|Opportunity ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PostalCode`|Postal Code|string| |20| | |
|`PreliminaryApplicationRefId`|Preliminary Application Reference ID|reference| |18| | |
|`Purpose`|Purpose|textarea| |32000| | |
|`RecruitmentPostingId`|Recruitment Posting ID|reference| |18| | |
|`ReferenceRecordId`|Reference Record ID|reference| |18| | |
|`RequirementsCompletedDate`|Requirements Completed Date|datetime| | | | |
|`ReturnReason`|Return Reason|textarea| |1333| | |
|`Score`|Score|double| | |18|2|
|`ScoreReason`|Score Reason|textarea| |32000| | |
|`ScoreType`|Score Type|picklist| |40| | |
|`Stage`|Stage|picklist| |40| | |
|`State`|State|string| |80| | |
|`Street`|Street|textarea| |255| | |
|`SubType`|Sub Type|picklist| |40| | |
|`SubmissionDate`|Submission Date|date| | | | |
|`SubmittedById`|Submitted By ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ThirdPartyLoanProviderAccountId`|Account ID|reference| |18| | |
|`TierType`|Tier Type|picklist| |40| | |
|`Title`|Title|string| |255| | |
|`TotalDebtToIncomePercent`|Total Debt To Income Percentage|percent| | |3|0|
|`TotalIncomeToExpenseRatio`|Total Income To Expense Ratio|double| | |18|2|
|`TotalLoanToValuePercent`|Total Loan To Value Percentage|percent| | |3|0|
|`Type`|Type|picklist| |40| | |
|`UsageType`|Usage Type|picklist| |255| | |

## ApplicationFormFeed

Feed tracking for ApplicationForm.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## ApplicationFormHistory

History for tracked fields of ApplicationForm.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationFormId`|Application Form ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Application Form History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ApplicationFormShare

Sharing for ApplicationForm.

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

