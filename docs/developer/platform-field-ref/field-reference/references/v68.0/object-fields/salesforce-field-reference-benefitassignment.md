---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8e32ef74500f1b24325841f3922440bfc36cfa6a3cc3b6128211d430fe38f67
title: BenefitAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-benefitassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-benefitassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe71c6d03cfa65b97119670566a1303a1de92996594a99485057a7bf2b922233
products:
  - Salesforce Platform
---

# BenefitAssignment

Represents the enrollment information of an individual or business that is captured in an application. For example, an individual who is unemployed can raise an application requesting help from the government. If it is approved, the individual is enrolled into the unemployment insurance benefit. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see BenefitAssignment in the *Education Cloud Developer Guide* and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApprovalRejectionReason`|Approval Rejection Reason|string| |255| | |
|`ApprovalStatus`|Approval Status|picklist| |40| | |
|`AssignmentDate`|Assignment Date|date| | | | |
|`BenefitAssignmentKeywords`|Benefit Assignment Keywords|textarea| |65000| | |
|`BenefitAssignmentSummary`|Benefit Assignment Summary|textarea| |32000| | |
|`BenefitId`|Benefit ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EarningThresholdAmount`|Earning Threshold Amount|currency| | |18|2|
|`EligibilityDeterminationmethod`|Eligibility Determination Method|picklist| |40| | |
|`EndDateTime`|End Date Time|datetime| | | | |
|`EnrolleeId`|Enrollee ID|reference| |18| | |
|`EnrollmentCount`|Enrollment Count|int|9| | | |
|`EntitlementAmount`|Entitlement Amount|currency| | |18|2|
|`Id`|Benefit Assignment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaximumBenefitAmount`|Maximum Benefit Amount|currency| | |18|2|
|`MinimumBenefitAmount`|Minimum Benefit Amount|currency| | |18|2|
|`Name`|Name|string| |255| | |
|`NextPayoutDate`|Next Payout Date|date| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentRecordId`|Parent Record ID|reference| |18| | |
|`PayoutFrequency`|Payout Frequency|picklist| |255| | |
|`Priority`|Priority|picklist| |255| | |
|`ProgramEnrollmentId`|Program Enrollment ID|reference| |18| | |
|`Quantity`|Quantity|int|9| | | |
|`RecertificationDueDate`|Recertification Due Date|date| | | | |
|`RecertificationStatus`|Recertification Status|picklist| |255| | |
|`ReferenceNumber`|Reference Number|string| |255| | |
|`RemainingAmount`|Remaining Amount|currency| | |18|2|
|`StartDateTime`|Start Date Time|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaskJobStatus`|Task Job Status|picklist| |255| | |
|`TaskJobStatusMessage`|Task Job Status Message|textarea| |2000| | |
|`TerminationNotificationDate`|Termination Notification Date|date| | | | |
|`TerminationReason`|Termination Reason|picklist| |40| | |
|`TotalApprovedAmount`|Total Approved Amount|currency| | |18|2|
|`TotalPaidAmount`|Total Paid Amount|currency| | |18|2|
|`UnitOfMeasureId`|Unit of Measure ID|reference| |18| | |

## BenefitAssignmentFeed

Feed tracking for BenefitAssignment.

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
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## BenefitAssignmentHistory

History for tracked fields of BenefitAssignment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitAssignmentId`|Benefit Assignment ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Benefit Assignment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## BenefitAssignmentShare

Sharing for BenefitAssignment.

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

