---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f50e0d86f107faf35cc67d16fb50747a9f92339b397fe4af6736f0c5e0af9f6
title: PatientImmunization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-patientimmunization.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-patientimmunization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ac3e6f68feaf7756d127c368f8f96eedef8e6f97ddbea15bedba0e99925b1d2
products:
  - Salesforce Platform
---

# PatientImmunization

Represents information about a patient’s immunizations. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PatientImmunization in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareObservationId`|Care Observation ID|reference| |18| | |
|`ClinicalEncounterId`|Clinical Encounter ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrentDose`|Current Dose|string| |80| | |
|`DiagnosticSummaryId`|Diagnostic Summary ID|reference| |18| | |
|`Dose`|Dose|double| | |6|2|
|`DoseUnitId`|Unit of Measure ID|reference| |18| | |
|`ExpirationDate`|Expiration Date|datetime| | | | |
|`FacilityId`|Healthcare Facility ID|reference| |18| | |
|`HealthConditionId`|Health Condition ID|reference| |18| | |
|`Id`|Patient Immunization ID|id| |18| | |
|`ImmunizationRecommendation`|Immunization Recommendation|string| |80| | |
|`InformationSourceId`|Code Set Bundle ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRecordedByVaccinator`|Recorded By Vaccinator|boolean| | | | |
|`IsSubpotent`|Subpotent|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LotNumber`|Lot Number|string| |80| | |
|`Manufacturer`|Manufacturer|string| |80| | |
|`ManufacturerAccountId`|Account ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PatientId`|Account ID|reference| |18| | |
|`ReasonCodeId`|Code Set Bundle ID|reference| |18| | |
|`RecommendedDoses`|Recommended Doses|string| |80| | |
|`RecommendingAuthority`|Recommending Authority|string| |80| | |
|`RecordCreationDateTime`|Record Creation Date|datetime| | | | |
|`RouteId`|Code Set Bundle ID|reference| |18| | |
|`SiteId`|Code Set Bundle ID|reference| |18| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System ID|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`StatusReasonCodeId`|Code Set Bundle ID|reference| |18| | |
|`SubpotencyReasonCodeId`|Code Set Bundle ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetDiseaseCodeId`|Code Set Bundle ID|reference| |18| | |
|`VaccinationDate`|Vaccination Date|datetime| | | | |
|`VaccinationPeriod`|Vaccination Period|string| |80| | |
|`VaccineCodeId`|Code Set Bundle ID|reference| |18| | |

## PatientImmunizationFeed

Feed tracking for PatientImmunization.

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

## PatientImmunizationHistory

History for tracked fields of PatientImmunization.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Patient Immunization History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PatientImmunizationId`|Patient Immunization ID|reference| |18| | |

## PatientImmunizationShare

Sharing for PatientImmunization.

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

