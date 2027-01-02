---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb42d1886b7323e72315b28bfff7b78d69b43bbcbc24b3078245779888bd49ff
title: DiagnosticSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-diagnosticsummary.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-diagnosticsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a11790b6ff28c3514449c3082829ef7cb988640c3e6ab01419f06cc105810701
products:
  - Salesforce Platform
---

# DiagnosticSummary

Represents the findings, interpretations, and summaries of tests performed on patients. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DiagnosticSummary in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttachmentLanguage`|Attachment Language|string| |255| | |
|`AuthenticatorId`|Authenticator ID|reference| |18| | |
|`BasedOnId`|Primarily Based On ID|reference| |18| | |
|`CareObservationId`|Care Observation ID|reference| |18| | |
|`CaseId`|Case ID|reference| |18| | |
|`Category`|Category|multipicklist| |4099|0| |
|`ClinicalEncounterId`|Clinical Encounter ID|reference| |18| | |
|`CodeId`|Code Set Bundle ID|reference| |18| | |
|`ContentDocumentId`|Content Document ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustodianId`|Account ID|reference| |18| | |
|`DocumentFormatCodeId`|Code Set ID|reference| |18| | |
|`DocumentSecurityCodeId`|Code Set Bundle ID|reference| |18| | |
|`DocumentStage`|Document Stage|picklist| |40| | |
|`DocumentTypeCodeId`|Code Set Bundle ID|reference| |18| | |
|`EffectiveEndDateTime`|Effective End Date|datetime| | | | |
|`EffectiveStartDateTime`|Effective Start Date|datetime| | | | |
|`Id`|Diagnostic Summary ID|id| |18| | |
|`ImageComments1`|Image Comments 1|string| |255| | |
|`ImageComments2`|Image Comments 2|string| |255| | |
|`ImageComments3`|Image Comments 3|string| |255| | |
|`ImageComments4`|Image Comments 4|string| |255| | |
|`ImageComments5`|Image Comments 5|string| |255| | |
|`ImageUrl1`|Image URL 1|url| |255| | |
|`ImageUrl2`|Image URL 2|url| |255| | |
|`ImageUrl3`|Image URL 3|url| |255| | |
|`ImageUrl4`|Image URL 4|url| |255| | |
|`ImageUrl5`|Image URL 5|url| |255| | |
|`InterpretedById`|Care Performer ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IssuedById`|Care Performer ID|reference| |18| | |
|`IssuedDateTime`|Date Issued|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PatientId`|Account ID|reference| |18| | |
|`PrimaryProviderId`|Primary Provider ID|reference| |18| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System ID|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`Summary`|Summary|string| |255| | |
|`SummaryCodeId`|Code Set Bundle ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UsageType`|Usage Type|picklist| |255| | |

## DiagnosticSummaryFeed

Feed tracking for DiagnosticSummary.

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

## DiagnosticSummaryHistory

History for tracked fields of DiagnosticSummary.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`DiagnosticSummaryId`|Diagnostic Summary ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Diagnostic Summary History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## DiagnosticSummaryShare

Sharing for DiagnosticSummary.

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

