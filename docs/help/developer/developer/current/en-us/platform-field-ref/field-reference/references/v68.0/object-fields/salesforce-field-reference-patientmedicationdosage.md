---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a614c5574f6faecd2d97e33e21c1de094b115f39c3d1a3c2c746c11cd105b49
title: PatientMedicationDosage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-patientmedicationdosage.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-patientmedicationdosage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f14f058c6fa4f6cc183adc745c38d3e9797b368c4e9ff9b987a632cfee357fc
products:
  - Salesforce Platform
---

# PatientMedicationDosage

Represents dosage information for medication. This object is primarily used to add dosage information in MedicationStatement, MedicationRequest, or MedicationDispense records. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PatientMedicationDosage in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalInstruction`|Additional Instruction|textarea| |32000| | |
|`Comments`|Comments|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DosageDefinitionType`|Dosage Definition Type|picklist| |40| | |
|`DosageQuantityDenominator`|Dosage Quantity Denominator|double| | |6|2|
|`DosageQuantityNumerator`|Dosage Quantity Numerator|double| | |6|2|
|`DosageQuantityType`|Dosage Quantity Type|picklist| |40| | |
|`DosageRateDenominator`|Dosage Frequency Denominator|double| | |6|2|
|`DosageRateNumerator`|Dosage Frequency Numerator|double| | |6|2|
|`DosageRateType`|Dosage Frequency Type|picklist| |40| | |
|`DosageRateUnitId`|Unit of Measure ID|reference| |18| | |
|`DosageUnitId`|Unit of Measure ID|reference| |18| | |
|`DosePrerequisiteId`|Code Set Bundle ID|reference| |18| | |
|`Id`|Patient Medication Dosage ID|id| |18| | |
|`IsAsNeeded`|As Needed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MethodId`|Code Set Bundle ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`ParentRecordId`|Parent Record ID|reference| |18| | |
|`PatientInstruction`|Patient Instruction|textarea| |32000| | |
|`RouteId`|Code Set Bundle ID|reference| |18| | |
|`Sequence`|Sequence|double| | |6|2|
|`SiteId`|Code Set Bundle ID|reference| |18| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System ID|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimingId`|Activity Timing ID|reference| |18| | |

## PatientMedicationDosageFeed

Feed tracking for PatientMedicationDosage.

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

## PatientMedicationDosageHistory

History for tracked fields of PatientMedicationDosage.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Patient Medication Dosage History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PatientMedicationDosageId`|Patient Medication Dosage ID|reference| |18| | |

