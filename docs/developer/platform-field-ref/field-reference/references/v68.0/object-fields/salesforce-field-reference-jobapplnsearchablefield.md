---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76e33ccb1a02a8ed1dd56a7f337c6cebaae40e6e888ba8f503cc564cf413e9f3
title: JobApplnSearchableField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-jobapplnsearchablefield.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-jobapplnsearchablefield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff6341e41612ad2d5e7d1081b34d904fa1a3ee6356bea8c45af1cde0bdd2dd33
products:
  - Salesforce Platform
---

# JobApplnSearchableField

Represents searchable data for job applications, enabling criteria-based search and filtering to find applications that match the user-specific criteria. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see JobApplnSearchableField in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`ApplicantEmail`|Applicant Email|string| |255| | |
|`ApplicantExperience`|Applicant Experience|picklist| |255| | |
|`ApplicantName`|Applicant Name|string| |255| | |
|`ApplicantQualification`|Applicant Qualification|string| |255| | |
|`ApplicationFormId`|Application Form ID|reference| |18| | |
|`ApplicationFormName`|Application Form Name|string| |255| | |
|`ApplicationFormStage`|Application Form Stage|string| |255| | |
|`AppliedDate`|Applied Date|date| | | | |
|`CandidateSourceKey`|Candidate Source Key|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmploymentOfferStatus`|Employment Offer Status|string| |255| | |
|`Geolocation`|Geolocation|location|0|0|0|0|
|`GeolocationLatitude`|Geolocation Latitude|double| | |18|15|
|`GeolocationLongitude`|Geolocation Longitude|double| | |18|15|
|`Id`|Job Application Searchable Field ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JobPositionId`|Job Position ID|reference| |18| | |
|`JobPositionName`|Job Position Name|string| |255| | |
|`LastEvaluationDecision`|Last Evaluation Decision|string| |255| | |
|`LastEvaluationId`|Application Form Evaluation ID|reference| |18| | |
|`LastEvaluationName`|Last Evaluation Name|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`LocationName`|Location Name|string| |255| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RecruitmentPostingId`|Recruitment Posting ID|reference| |18| | |
|`RecruitmentPostingName`|Recruitment Posting Name|string| |255| | |
|`RecruitmentRequisitionId`|Recruitment Requisition ID|reference| |18| | |
|`RequisitionIdentifier`|Requisition Identifier|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## JobApplnSearchableFieldShare

Sharing for JobApplnSearchableField.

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

