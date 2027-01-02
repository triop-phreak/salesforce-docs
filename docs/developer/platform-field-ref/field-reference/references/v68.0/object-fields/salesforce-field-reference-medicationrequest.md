---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf6ad50578adfed46d8d98e83b4f0f97f09130b4c15d0975dc9abc7057c6c05d
title: MedicationRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-medicationrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-medicationrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41ec329b6739deb743dccb5bed2beeed446eefeda0cd3287f91123a2d4d44bed
products:
  - Salesforce Platform
---

# MedicationRequest

Represents a request or order for the supply of medication, along with information about how it should be administered. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see MedicationRequest in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AllowedSubstitutionTypeCodeId`|Code Set Bundle ID|reference| |18| | |
|`CanSubstitute`|Can be Substitute|boolean| | | | |
|`CarePlanId`|Care Plan ID|reference| |18| | |
|`CaseId`|Case ID|reference| |18| | |
|`ClinicalEncounterId`|Clinical Encounter ID|reference| |18| | |
|`ClinicalServiceRequestId`|Clinical Service Request ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DispenseInterval`|Dispense Interval|double| | |6|2|
|`DispenseIntervalUnitId`|Unit of Measure ID|reference| |18| | |
|`DispenserId`|Account ID|reference| |18| | |
|`FillDurationUnitId`|Unit of Measure ID|reference| |18| | |
|`FillQuantityUnitId`|Unit of Measure ID|reference| |18| | |
|`Id`|Medication Request ID|id| |18| | |
|`InitialFillDuration`|Initial Fill Duration|double| | |6|2|
|`InitialFillQuantity`|Initial Fill Quantity|double| | |6|2|
|`IsDeleted`|Deleted|boolean| | | | |
|`IsIgnored`|Ignore request|boolean| | | | |
|`IsSecondaryInformation`|Secondary Information Source|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MedicationAdministrationContextId`|Code Set Bundle ID|reference| |18| | |
|`MedicationCodeId`|Code Set Bundle ID|reference| |18| | |
|`MedicationId`|Medication ID|reference| |18| | |
|`MedicationRequestGroupId`|Identifier ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PatientId`|Account ID|reference| |18| | |
|`PerformerId`|Performer ID|reference| |18| | |
|`PerformerTypeId`|Code Set Bundle ID|reference| |18| | |
|`PrescribedDate`|Prescribed Date|datetime| | | | |
|`PrescriptionPeriodEnd`|Prescription Period End|datetime| | | | |
|`PrescriptionPeriodStart`|Prescription Period Start|datetime| | | | |
|`PreviousPrescriptionId`|Medication Request ID|reference| |18| | |
|`Priority`|Priority|picklist| |40| | |
|`ReasonCodeId`|Code Set Bundle ID|reference| |18| | |
|`ReasonReferenceId`|Reason Reference ID|reference| |18| | |
|`RefillDuration`|Refill Duration|double| | |6|2|
|`RefillQuantity`|Refill Quantity|double| | |6|2|
|`RefillsAllowed`|Refills Allowed|int|9| | | |
|`RelatedRequestId`|Medication Request ID|reference| |18| | |
|`RequesterId`|Requester ID|reference| |18| | |
|`SecondarySourceId`|Secondary Source ID|reference| |18| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System ID|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`StatusReasonCodeId`|Code Set Bundle ID|reference| |18| | |
|`SubstitutionReasonCodeId`|Code Set Bundle ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TherapyDuration`|Therapy Duration|picklist| |40| | |
|`Type`|Type|picklist| |40| | |

## MedicationRequestFeed

Feed tracking for MedicationRequest.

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

## MedicationRequestHistory

History for tracked fields of MedicationRequest.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Medication Request History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MedicationRequestId`|Medication Request ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## MedicationRequestShare

Sharing for MedicationRequest.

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

