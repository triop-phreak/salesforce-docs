---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 873d006328316e71197bca093d74f8fc3b70021413f6691041f9bb91a1cf9e14
title: ResearchStdySearchableField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-researchstdysearchablefield.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-researchstdysearchablefield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b89bcc803140883ccdd8b89bdf1df5eb7800c6926742d653efdd8a25ab75f9c
products:
  - Salesforce Platform
---

# ResearchStdySearchableField

Represents a common dataset that includes multiple fields and values from multiple objects and serves as the basis for searches related to research studies. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ResearchStdySearchableField in the *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrentEnrolleCount`|Current Enrollee Count|int|9| | | |
|`Description`|Description|textarea| |4000| | |
|`DoesAcceptHealthyCandidates`|Does Accept Healthy Candidates|boolean| | | | |
|`EligibleGender`|Eligible Gender|string| |255| | |
|`EndDateTime`|End Date Time|datetime| | | | |
|`Focus`|Focus|textarea| |4000| | |
|`Id`|Research Study Searchable Fields ID|id| |18| | |
|`Intent`|Intent|string| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Keywords`|Keywords|textarea| |4000| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaximumEligibleAge`|Maximum Eligible Age|int|9| | | |
|`MinimumEligibleAge`|Minimum Eligible Age|int|9| | | |
|`Name`|Name|string| |255| | |
|`OmniProcess`|Omni Process|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Phase`|Phase|string| |255| | |
|`PrimaryConditionArea`|Primary Condition Area|textarea| |4000| | |
|`ResearchStudyId`|Research Study ID|reference| |18| | |
|`ResearchStudyNumber`|Research Study Number|string| |255| | |
|`ResearchStudyType`|Research Study Type|string| |255| | |
|`SiteCount`|Number Of Sites|int|9| | | |
|`Sponsor`|Sponsor|string| |255| | |
|`StartDateTime`|Start Date Time|datetime| | | | |
|`Status`|Status|string| |255| | |
|`Summary`|Summary|textarea| |4000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetEnrolleeCount`|Target Enrollee Count|int|9| | | |
|`Title`|Title|textarea| |4000| | |

## ResearchStdySearchableFieldFeed

Feed tracking for ResearchStdySearchableField.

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

## ResearchStdySearchableFieldHistory

History for tracked fields of ResearchStdySearchableField.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Research Study Searchable Field History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ResearchStdySearchableFieldId`|Research Study Searchable Fields ID|reference| |18| | |

## ResearchStdySearchableFieldShare

Sharing for ResearchStdySearchableField.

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

