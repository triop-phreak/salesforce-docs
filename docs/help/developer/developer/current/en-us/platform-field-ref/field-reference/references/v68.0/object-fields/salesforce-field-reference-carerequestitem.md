---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfbd9388aaf7e742ec4b2495e6546068e99dd9d5b8f8b7c68f6a733f501d2390
title: CareRequestItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-carerequestitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-carerequestitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea2e7fc7711e1401781bc8c34cb27f179d91e90616919829bba201c73c4625d2
products:
  - Salesforce Platform
---

# CareRequestItem

Represents the details of a care service request, including name, modifiers, and the effective date. One or more care service requests can be associated with a care request.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareRequestItem in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AmbulanceTransportDistance`|Ambulance Transport Distance|double| | |7|2|
|`AmbulanceTransportReason`|Ambulance Transport Reason|picklist| |40| | |
|`AmbulanceTransportType`|Ambulance Transport Type|picklist| |40| | |
|`ApprovedLengthOfStay`|Approved Length of Stay|int|9| | | |
|`ApprovedLevelOfCare`|Approved Level of Care|picklist| |40| | |
|`ApprovedQuantity`|Approved Quantity|int|9| | | |
|`ApprovedServiceEndDate`|Approved Service End Date|date| | | | |
|`ApprovedServiceStartDate`|Approved Service Start Date|date| | | | |
|`AssertionIdentifier`|Assertion Identifier|string| |255| | |
|`AuthApprovalIdentifier`|Authorization Approval Identifier|string| |255| | |
|`AuthorizationRefIdentifier`|Authorization Reference Identifier|string| |255| | |
|`CareRequestCaseId`|Case ID|reference| |18| | |
|`CareRequestId`|Care Request ID|reference| |18| | |
|`ClinicalDetermination`|Clinical Determination|picklist| |40| | |
|`ClinicalDeterminationNotes`|Clinical Determination Notes|textarea| |4000| | |
|`ClinicalDeterminationReasonId`|Code Set ID|reference| |18| | |
|`ClinicalServiceRequestId`|Clinical Service Request ID|reference| |18| | |
|`CodeDescription`|Code Description|string| |255| | |
|`CodeType`|Code Type|picklist| |40| | |
|`CodeTypeIdentifier`|Code Type ID|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CumulativeLengthOfStay`|Cumulative Length of Stay|int|9| | | |
|`CurrentLevelOfCare`|Current Level of Care|picklist| |40| | |
|`DecisionDate`|Decision Date|datetime| | | | |
|`DeniedLevelOfCare`|Denied Level of Care|picklist| |40| | |
|`DeniedQuantity`|Denied Quantity|int|9| | | |
|`EffectiveDate`|Effective Date|date| | | | |
|`EndDate`|End Date|date| | | | |
|`FreeFormProcedureDescription`|Free Form Procedure Description|textarea| |255| | |
|`Id`|Care Request Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ModifiedCodeDescription`|Modified Code Description|string| |255| | |
|`ModifiedCodeIdentifier`|Modified Code|string| |32| | |
|`ModifiedCodeType`|Modified Code Type|picklist| |40| | |
|`ModifiedCodeTypeIdentifier`|Modified Code Type ID|string| |255| | |
|`ModifiedEffectiveDate`|Modified Effective Date|date| | | | |
|`ModifiedEndDate`|Modified End Date|date| | | | |
|`ModifiedLevelOfCare`|Modified Level of Care|picklist| |40| | |
|`ModifiedModifier`|Modified Modifier|string| |32| | |
|`ModifiedModifierDescription`|Modified Modifier Description|string| |255| | |
|`ModifiedProcedureCodeId`|Healthcare Procedure ID|reference| |18| | |
|`ModifiedProcedureCodeSetId`|Modified Procedure Code Set ID|reference| |18| | |
|`ModifiedQuantity`|Modified Quantity|int|9| | | |
|`Modifier`|Modifier|string| |32| | |
|`Modifier2`|Modifier 2|string| |32| | |
|`Modifier2Description`|Modifier 2 Description|string| |255| | |
|`Modifier3`|Modifier 3|string| |32| | |
|`Modifier3Description`|Modifier 3 Description|string| |255| | |
|`Modifier4`|Modifier 4|string| |32| | |
|`Modifier4Description`|Modifier 4 Description|string| |255| | |
|`ModifierCodeSetId`|Modifier Code Set ID|reference| |18| | |
|`ModifierDescription`|Modifier Description|string| |255| | |
|`Name`|Name|string| |255| | |
|`Priority`|Priority|picklist| |40| | |
|`ProcedureCodeId`|Healthcare Procedure ID|reference| |18| | |
|`ProcedureCodeSetId`|Procedure Code Set ID|reference| |18| | |
|`Quantity`|Quantity|int|9| | | |
|`QuantityType`|Quantity Type|picklist| |40| | |
|`ReasonCodeId`|Reason Code ID|reference| |18| | |
|`RequestType`|Request Type|picklist| |40| | |
|`RequestedLengthOfStay`|Requested Length of Stay|int|9| | | |
|`RequestedLevelOfCare`|Requested Level of Care|picklist| |40| | |
|`RequestedServiceEndDate`|Requested Service End Date|date| | | | |
|`RequestedServiceStartDate`|Requested Service Start Date|date| | | | |
|`RequiredResponseCount`|Required Response Count|int|9| | | |
|`ResponseDateTime`|Response Date|datetime| | | | |
|`ServiceCategory`|Service Category|string| |64| | |
|`ServiceCategoryCode`|Service Category Code|string| |64| | |
|`ServicingFacilityId`|Servicing Facility ID|reference| |18| | |
|`ServicingProviderId`|Healthcare Provider ID|reference| |18| | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`StatusCodeId`|Code Set Bundle ID|reference| |18| | |
|`StatusReason`|Status Reason|picklist| |40| | |
|`SubmittedDateTime`|Submitted Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TransactionNumber`|Transaction Number|int|9| | | |
|`TransportLocationId`|Account ID|reference| |18| | |

## CareRequestItemFeed

Feed tracking for CareRequestItem.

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

## CareRequestItemHistory

History for tracked fields of CareRequestItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareRequestItemId`|Care Request Item ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Request Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

