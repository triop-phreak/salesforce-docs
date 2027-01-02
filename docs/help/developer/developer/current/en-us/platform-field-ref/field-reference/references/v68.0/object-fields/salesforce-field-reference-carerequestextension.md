---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a2c6fb1b9f9b66d5efb58aca88b8a9121a9efa1f8779f6e64089f562f3b8ce0
title: CareRequestExtension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-carerequestextension.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-carerequestextension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c3f77c99854fa5f75413fc170db4026d38ddbebdfdac711cc82cd28823499c7
products:
  - Salesforce Platform
---

# CareRequestExtension

Represents extra details for a care request such as the subscriber details for the member's health plan, home healthcare status, and ambulance transportation details.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareRequestExtension in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AmbulanceTransportReason`|Ambulance Transport Reason|picklist| |40| | |
|`AmbulanceTransportType`|Ambulance Transport Type|picklist| |40| | |
|`AppealEffectuationDateTime`|Appeal Effectuation Date|datetime| | | | |
|`AuthorizationRefIdentifier`|Authorization Reference Identifier|string| |255| | |
|`CareRequestCaseId`|Case ID|reference| |18| | |
|`CareRequestId`|Care Request ID|reference| |18| | |
|`CaseSubStatus`|Case Sub Status|picklist| |40| | |
|`ClientSourceSysIdentifier`|Client Source System Identifier|string| |255| | |
|`CoveragePlanTypeId`|Code Set Bundle ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DocumentAttachmentStatus`|Document Attachment Status|picklist| |40| | |
|`HealthcareProviderId`|Healthcare Provider ID|reference| |18| | |
|`HomeHealthCertificationEndDate`|Home Health Certification End Date|date| | | | |
|`HomeHealthCertificationStartDate`|Home Health Certification Start Date|date| | | | |
|`HomeHealthStartDate`|Home Health Start Date|date| | | | |
|`Id`|Care Request Extension ID|id| |18| | |
|`IndependentReviewDetermination`|Independent Review Determination|picklist| |40| | |
|`IndependentReviewDeterminationDate`|Independent Review Determination Date|datetime| | | | |
|`IndependentReviewSubmissionDate`|Independent Review Submission Date|datetime| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsIndependentReviewRequired`|Independent Review Required|boolean| | | | |
|`IsMedicareCoverage`|Medicare Coverage|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NursingHomeResidentialStatus`|Nursing Home Residential Status|picklist| |40| | |
|`PriorDischargeStatus`|Prior Discharge Status|picklist| |40| | |
|`ReferenceCaseType`|Reference Case Type|picklist| |40| | |
|`ReopenDecisionDateTime`|Reopen Decision Date|datetime| | | | |
|`ReopenRequestOutcome`|Reopen Request Outcome|picklist| |40| | |
|`ReopenRequestType`|Reopen Request Type|picklist| |40| | |
|`ReopenedById`|User ID|reference| |18| | |
|`RequestExtensionReason`|Request Extension Reason|textarea| |32000| | |
|`RequestExtnDecisionDateTime`|Request Extension Decision Date|datetime| | | | |
|`RequestOutcome`|Request Outcome|picklist| |40| | |
|`RequestOutcomeDesc`|Request Outcome Description|textarea| |32000| | |
|`RequestType`|Request Type|picklist| |40| | |
|`RequestingProviderId`|Healthcare Provider ID|reference| |18| | |
|`ResolutionDescription`|Resolution Description|textarea| |32000| | |
|`ServiceLevel`|Service Level|picklist| |40| | |
|`ServiceType`|Service Type|string| |255| | |
|`ServicingFacilityId`|Servicing Facility ID|reference| |18| | |
|`ServicingProviderId`|Healthcare Provider ID|reference| |18| | |
|`SubscriberId`|Account ID|reference| |18| | |
|`SubscriberMemberIdentifier`|Subscriber Member ID|string| |64| | |
|`SupportingDocUrl`|Supporting Documentation URL|url| |2048| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalAmbulanceTransportDistance`|Total Ambulance Transport Distance|double| | |5|2|
|`UnitofMeasureId`|Unit of Measure ID|reference| |18| | |

## CareRequestExtensionFeed

Feed tracking for CareRequestExtension.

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

## CareRequestExtensionHistory

History for tracked fields of CareRequestExtension.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareRequestExtensionId`|Care Request Extension ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Request Extension History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

