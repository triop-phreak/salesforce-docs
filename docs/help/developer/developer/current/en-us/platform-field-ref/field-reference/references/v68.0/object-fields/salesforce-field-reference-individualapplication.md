---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6faa1af92e470f1fbbe30c7386ec9eaea993f3625c8d72861418159ea8c70563
title: IndividualApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-individualapplication.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-individualapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ebe28cbf28f5441efdf53e4d21721abcc97c37ee4fd62e64822328d1b71cae0
products:
  - Salesforce Platform
---

# IndividualApplication

Represents an application form submitted by an individual or organization. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see IndividualApplication in the *Agentforce Health Developer Guide*, *Education Cloud Developer Guide*, *Emergency Response Management Object Reference*, *Emergency Response Management for Public Health Developer Guide*, *Energy and Utilities Cloud Developer Guide*, *Grantmaking Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AmountPaid`|Amount Paid|currency| | |18|2|
|`ApplicationCaseId`|Case ID|reference| |18| | |
|`ApplicationCategory`|Application Tier|picklist| |40| | |
|`ApplicationFormTemplateId`|Application Form Template ID|reference| |18| | |
|`ApplicationReferenceNumber`|Application Reference Number|string| |255| | |
|`ApplicationType`|Application Type|picklist| |40| | |
|`AppliedDate`|Applied Date|datetime| | | | |
|`ApprovedDate`|Approved Date|datetime| | | | |
|`BenefitAssignmentId`|Benefit Assignment ID|reference| |18| | |
|`BenefitId`|Benefit ID|reference| |18| | |
|`BudgetId`|Budget ID|reference| |18| | |
|`BusinessHoursId`|Business Hours ID|reference| |18| | |
|`BusinessTypeId`|Business Type ID|reference| |18| | |
|`Category`|Category|picklist| |40| | |
|`ClaimId`|Claim ID|reference| |18| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`EntitlementId`|Entitlement ID|reference| |18| | |
|`ExternalProject`|External Project Id|string| |255| | |
|`HealthcareProviderId`|Healthcare Provider ID|reference| |18| | |
|`Id`|Individual Application ID|id| |18| | |
|`IsApprovalRequired`|Approval Required|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOwnerEditable`|Grant edit access to record owner|boolean| | | | |
|`IsSlaPaused`|SLA Paused|boolean| | | | |
|`IsSubmittedByThirdParty`|Submitted by Third Party|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LicensePermitNameId`|Business License ID|reference| |18| | |
|`LicenseTypeId`|Regulatory Authorization Type ID|reference| |18| | |
|`MilestoneStatus`|Milestone Status|string| |30| | |
|`Name`|Application ID|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentApplicationId`|Parent Individual Application ID|reference| |18| | |
|`PaymentDate`|Payment Date|datetime| | | | |
|`RejectionReason`|Rejection Reason|picklist| |40| | |
|`RequirementsCompleteDate`|Requirements Complete Date|datetime| | | | |
|`SavedApplicationRefId`|Preliminary Application Reference ID|reference| |18| | |
|`ServiceType`|Service Type|picklist| |40| | |
|`SlaExitDate`|SLA Exit Date|datetime| | | | |
|`SlaPauseDate`|SLA Pause Date|datetime| | | | |
|`SlaStartDate`|SLA Start Date|datetime| | | | |
|`Status`|Application Status|picklist| |40| | |
|`SubmittedByAccountId`|Account ID|reference| |18| | |
|`SubmittedByContactId`|Contact ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WasReturned`|Returned to Applicant|boolean| | | | |

## IndividualApplicationFeed

Feed tracking for IndividualApplication.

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

## IndividualApplicationHistory

History for tracked fields of IndividualApplication.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Individual Application History ID|id| |18| | |
|`IndividualApplicationId`|Individual Application ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## IndividualApplicationShare

Sharing for IndividualApplication.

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

