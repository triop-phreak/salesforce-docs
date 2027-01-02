---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abbc9d637724af3c78a98a487fefa987736f41c5f50f9e021e6f2d4ba9e4ad68
title: ResearchStudy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-researchstudy.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-researchstudy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5938be0849b2e51dea402987bbd18667763ec256847a58d2e6b29c63e826ca98
products:
  - Salesforce Platform
---

# ResearchStudy

Represents the details of a research study that include its design, execution, and oversight. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ResearchStudy in the *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BiospecRetention`|Biospec Retention|picklist| |40| | |
|`BlindingTypeCodeId`|Blinding Type ID|reference| |18| | |
|`CareProgramId`|Care Program ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |5000| | |
|`DiscontinuationReason`|Discontinuation Reason|picklist| |40| | |
|`EligibleGender`|Eligible Gender|picklist| |40| | |
|`EligibleMaximumAge`|Eligible Maximum Age|int|9| | | |
|`EligibleMinimumAge`|Eligible Minimum Age|int|9| | | |
|`EndDate`|End Date|datetime| | | | |
|`Id`|Research Study ID|id| |18| | |
|`InclusionExclusionCriteria`|Inclusion And Exclusion Criteria|textarea| |32000| | |
|`IntentType`|Intent Type|picklist| |40| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Phase`|Phase|picklist| |40| | |
|`PrimaryContactInformationId`|Contact Point Phone ID|reference| |18| | |
|`ProtocolDocumentId`|Protocol Document ID|reference| |18| | |
|`PublicationStatus`|Publication Status|picklist| |40| | |
|`ResearchStudyNumber`|Research Study Number|string| |40| | |
|`ShouldAcptHealthyCandidates`|Accept Healthy Candidates|boolean| | | | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`StartDate`|Start Date|datetime| | | | |
|`Summary`|Summary|textarea| |5000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|textarea| |5000| | |
|`Type`|Type|picklist| |40| | |
|`UniformResourceIdentifier`|Uniform Resource Identifier|url| |255| | |

## ResearchStudyFeed

Feed tracking for ResearchStudy.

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

## ResearchStudyHistory

History for tracked fields of ResearchStudy.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Research Study History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ResearchStudyId`|Research Study ID|reference| |18| | |

## ResearchStudyShare

Sharing for ResearchStudy.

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

