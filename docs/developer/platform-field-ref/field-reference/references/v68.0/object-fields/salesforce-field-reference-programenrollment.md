---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 439b42b3c7ba856f6cb99a7dd073061d760e6776c2bfc4e8f19c68729e14c49f
title: ProgramEnrollment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-programenrollment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-programenrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee3346b7385977ed64346ef8d4d23c4f0dffa80a8a190b5acb5ea7279b0880c8
products:
  - Salesforce Platform
---

# ProgramEnrollment

Represents details of enrollment for benefits in a program. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProgramEnrollment in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Developer Guide*, *Energy and Utilities Cloud Developer Guide*, *Program Management Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ApplicationDate`|Application Date|date| | | | |
|`CareProgramEnrolleeId`|Care Program Enrollee ID|reference| |18| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrentMonthDisbCount`|Current Month Disbursed Count|double| | |8|2|
|`CurrentYearDisbCount`|Current Year Disbursed Count|double| | |8|2|
|`EligibilityLastVerifiedDate`|Eligibility Last Verified Date|date| | | | |
|`EndDate`|End Date|date| | | | |
|`EnrolleeRole`|Enrollee Role|picklist| |255| | |
|`Id`|Program Enrollment ID|id| |18| | |
|`IndividualApplicationId`|Individual Application ID|reference| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsAnonymous`|Is Anonymous|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PreviousMonthDisbCount`|Previous Month Disbursed Count|double| | |8|2|
|`PreviousYearDisbCount`|Previous Year Disbursed Count|double| | |8|2|
|`ProgramId`|Program ID|reference| |18| | |
|`SessionsAbsentCount`|Sessions Absent Count|int|9| | | |
|`SessionsAttendanceRate`|Sessions Attendance Rate|percent| | |5|0|
|`SessionsAttendedCount`|Sessions Attended Count|int|9| | | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProgramEnrollmentFeed

Feed tracking for ProgramEnrollment.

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

## ProgramEnrollmentHistory

History for tracked fields of ProgramEnrollment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Program Enrollment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProgramEnrollmentId`|Program Enrollment ID|reference| |18| | |

## ProgramEnrollmentShare

Sharing for ProgramEnrollment.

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

