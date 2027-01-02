---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 316d053506d73f0c0c27d1f2a2434c419bcc176b859b4a10571ccf34920f2e5e
title: RecruitmentPosting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recruitmentposting.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recruitmentposting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6672622e08df78a621a20609b7b1468f8d7fdf9d6f7943b54ecbe08959614ee3
products:
  - Salesforce Platform
---

# RecruitmentPosting

Represents an advertisement of a vacancy that you're recruiting for and specifies when and where the advertisement is posted. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RecruitmentPosting in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CandidateSourceKey`|Candidate Source Key|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Recruitment Posting ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastLeadGenerationDate`|Last Lead Generation Date|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PostingKeywords`|Posting Keywords|textarea| |65000| | |
|`PostingSummary`|Posting Summary|textarea| |32000| | |
|`PostingTitle`|Posting Title|string| |255| | |
|`PostingType`|Posting Type|picklist| |40| | |
|`RecruitmentRequisitionId`|Recruitment Requisition ID|reference| |18| | |
|`RequisitionIdentifier`|Requisition Identifier|string| |255| | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## RecruitmentPostingHistory

History for tracked fields of RecruitmentPosting.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Recruitment Posting History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RecruitmentPostingId`|Recruitment Posting ID|reference| |18| | |

## RecruitmentPostingShare

Sharing for RecruitmentPosting.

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

