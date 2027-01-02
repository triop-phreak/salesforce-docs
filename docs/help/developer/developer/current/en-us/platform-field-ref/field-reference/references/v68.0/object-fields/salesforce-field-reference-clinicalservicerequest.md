---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bebf0dcc3992c46b428613fad1987e9be858ba6f7e99a7aa9900f5e0d1edcba1
title: ClinicalServiceRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-clinicalservicerequest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-clinicalservicerequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc34614049a6b578b63500b49dd33c85ab3fb87cf8372571e6a4313cc5961a1d
products:
  - Salesforce Platform
---

# ClinicalServiceRequest

Represents requests for a procedure or diagnostic service that needs to be planned, proposed, or performed as part of the patient’s healthcare. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ClinicalServiceRequest in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BodySiteId`|Code Set Bundle ID|reference| |18| | |
|`CaseId`|Case ID|reference| |18| | |
|`CategoryId`|Code Set Bundle ID|reference| |18| | |
|`ConditionId`|Health Condition ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DateSigned`|Date Signed|datetime| | | | |
|`DiagnosticReportId`|Clinical Encounter Diagnosis ID|reference| |18| | |
|`EncounterId`|Clinical Encounter ID|reference| |18| | |
|`EndDate`|End Date|datetime| | | | |
|`FacilityCodeId`|Code Set Bundle ID|reference| |18| | |
|`FacilityId`|Healthcare Facility ID|reference| |18| | |
|`HasPrerequisites`|Has Prerequisites|boolean| | | | |
|`Id`|Clinical Service Request ID|id| |18| | |
|`IsAccepted`|Accepted|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsIgnored`|Ignore Request|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ObservationId`|Care Observation ID|reference| |18| | |
|`OrchestrationInstanceId`|Orchestration Run ID|reference| |18| | |
|`OriginalRequestId`|Clinical Service Request ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PatientId`|Account ID|reference| |18| | |
|`PatientInstruction`|Patient Instructions|textarea| |32000| | |
|`PerformerId`|Performer ID|reference| |18| | |
|`PerformerTypeId`|Code Set Bundle ID|reference| |18| | |
|`PrerequisiteCodeId`|Code Set Bundle ID|reference| |18| | |
|`Priority`|Priority ID|picklist| |40| | |
|`QuantityDenominator`|Quantity Denominator|double| | |6|2|
|`QuantityNumerator`|Quantity Numerator|double| | |6|2|
|`QuantityNumeratorUnitId`|Unit of Measure ID|reference| |18| | |
|`QuantityType`|Quantity Type|picklist| |255| | |
|`ReasonCodeId`|Code Set Bundle ID|reference| |18| | |
|`ReferralScore`|Referral Score|double| | |3|0|
|`RequestCodeId`|Code Set Bundle ID|reference| |18| | |
|`RequesterId`|Requester ID|reference| |18| | |
|`ServiceRequestGroupIdentifierId`|Identifier ID|reference| |18| | |
|`SourceChannel`|Source Channel|picklist| |40| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`StartDate`|Start Date|datetime| | | | |
|`Status`|Status ID|picklist| |40| | |
|`StatusReason`|Status Reason|multipicklist| |4099|0| |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type ID|picklist| |40| | |

## ClinicalServiceRequestFeed

Feed tracking for ClinicalServiceRequest.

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

## ClinicalServiceRequestHistory

History for tracked fields of ClinicalServiceRequest.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ClinicalServiceRequestId`|Clinical Service Request ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Clinical Service Request History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ClinicalServiceRequestShare

Sharing for ClinicalServiceRequest.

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

