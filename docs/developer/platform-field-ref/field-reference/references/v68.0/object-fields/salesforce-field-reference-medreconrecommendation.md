---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc1adc435332a4921691d9c8101284a62d1ddc5f85414d609026cf3b0739004c
title: MedReconRecommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-medreconrecommendation.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-medreconrecommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46adcc71a401be81b24fdc534e1c792fa20c777c8be1b23110d34ef9ab2225ec
products:
  - Salesforce Platform
---

# MedReconRecommendation

Stores information about a medication recommendation and associates a recommendation to a medication reconciliation. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see MedReconRecommendation in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`Id`|Medication Reconciliation Recommendation ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MedicationReconciliationId`|Medication Reconciliation ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`NoteForPatient`|Note for Patient|textarea| |32000| | |
|`NoteForProvider`|Note for Provider|textarea| |32000| | |
|`Priority`|Priority|picklist| |40| | |
|`RecommendationReasonSubtype`|Recommendation Reason Subtype|picklist| |40| | |
|`RecommendationReasonType`|Recommendation Reason Type|picklist| |40| | |
|`RecommendationSubtype`|Recommendation Subtype|picklist| |40| | |
|`RecommendationType`|Recommendation Type|picklist| |40| | |
|`SourceSysModifiedDateTime`|Source System Modified Date|datetime| | | | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System ID|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## MedReconRecommendationFeed

Feed tracking for MedReconRecommendation.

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

## MedReconRecommendationHistory

History for tracked fields of MedReconRecommendation.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Medication Reconciliation Recommendation History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MedReconRecommendationId`|Medication Reconciliation Recommendation ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

