---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a407a609dccf11064e96418d1bd4f9a58bb8a32daf2c688556f504228b529c1e
title: MedicationDispense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-medicationdispense.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-medicationdispense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea8a8ee8c771ff466a0b1f4aca824a3d6b59afdf225ad8b0fe8cefe6e1f48b85
products:
  - Salesforce Platform
---

# MedicationDispense

Represents the dispense of a medication to a patient in response to a medication request or order. This object also includes the instructions for how the medication is to be administered This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see MedicationDispense in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CollectedById`|Collected By ID|reference| |18| | |
|`ContextId`|Clinical Encounter ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeliveryLocationId`|Delivery Location ID|reference| |18| | |
|`DispenseTypeCodeId`|Dispense Type Code ID|reference| |18| | |
|`DispensedDateTime`|Dispensed Date|datetime| | | | |
|`HealthcareFacilityId`|Healthcare Facility ID|reference| |18| | |
|`Id`|Medication Dispense ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSubstituted`|Is Substituted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MedAdministrationSettingCategory`|Medication Administration Setting Category|picklist| |40| | |
|`MedicationCodeId`|Medication Code ID|reference| |18| | |
|`MedicationId`|Medication ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PatientId`|Account ID|reference| |18| | |
|`PreparedDateTime`|Prepared Date|datetime| | | | |
|`PrimaryDetectedIssueId`|Clinical Detected Issue ID|reference| |18| | |
|`PrimaryMedicationRequestId`|Medication Request ID|reference| |18| | |
|`PrimaryProcedureId`|Patient Medical Procedure ID|reference| |18| | |
|`Quantity`|Quantity|double| | |6|2|
|`QuantityUnitId`|Unit of Measure ID|reference| |18| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System Id|string| |255| | |
|`SourceSystemModifiedDateTime`|Source System Modified Date|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`StatusReasonCodeId`|Status Reason Code ID|reference| |18| | |
|`StatusReasonRelatedIssueId`|Clinical Detected Issue ID|reference| |18| | |
|`SubstitutedById`|Substituted By ID|reference| |18| | |
|`SubstitutionReason`|Substitution Reason|multipicklist| |4099|0| |
|`SubstitutionType`|Substitution Type|picklist| |40| | |
|`SupplyDaysCount`|Supply Days Count|double| | |6|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |

## MedicationDispenseFeed

Feed tracking for MedicationDispense.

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

## MedicationDispenseHistory

History for tracked fields of MedicationDispense.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Medication Dispense History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MedicationDispenseId`|Medication Dispense ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## MedicationDispenseShare

Sharing for MedicationDispense.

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

