---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a7f381be8fd622f5f81afeafd690b88a323bfef2285fce2873e815d2afe42d4
title: ApplicantApplicantRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-applicantapplicantrelation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-applicantapplicantrelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1bded12fe814b2fce351eb168fc61d4ad127d2e0ec18a3cc90008c225480bf0
products:
  - Salesforce Platform
---

# ApplicantApplicantRelation

Represents the relationship between applicants, where an applicant can be either a business entity or an individual. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ApplicantApplicantRelation in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicantId`|Applicant ID|reference| |18| | |
|`ApplicantRole`|Applicant Role|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DecisionMakingAuthorityType`|Decision-Making Authority Type|multipicklist| |4099|0| |
|`DeclarationType`|Declaration Type|multipicklist| |4099|0| |
|`Id`|Applicant-Applicant Relation ID|id| |18| | |
|`IsDecisionMakingAuthority`|Decision-Making Authority|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsShareholder`|Shareholder|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RelatedApplicantId`|Applicant ID|reference| |18| | |
|`RelatedApplicantRole`|Related Applicant Role|multipicklist| |4099|0| |
|`ShareholderHierarchyLevel`|Shareholder Hierarchy Level|int|9| | | |
|`ShareholderHierarchyRole`|Shareholder Hierarchy Role|picklist| |40| | |
|`ShareholderType`|Shareholder Type|multipicklist| |4099|0| |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalSharePercent`|Total Share Percent|percent| | |5|2|

## ApplicantApplicantRelationHistory

History for tracked fields of ApplicantApplicantRelation.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicantApplicantRelationId`|Applicant-Applicant Relation ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Applicant-Applicant Relation History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ApplicantApplicantRelationShare

Sharing for ApplicantApplicantRelation.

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

