---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8b18cb7dafd4411f6bbe008c1029167926608206efe3980e2da39ff347f8dfe
title: ClinicalEncounter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-clinicalencounter.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-clinicalencounter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3440659bd1f0971942ca95a8180caaa57a941de2d851148fc60be0a134af39b
products:
  - Salesforce Platform
---

# ClinicalEncounter

For more information, see ClinicalEncounter in the *Salesforce Health Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdmissionSource`|Admission Source|picklist| |40| | |
|`Category`|Category|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DestinationFacilityId`|Healthcare Facility ID|reference| |18| | |
|`DestinationOrganizationId`|Account ID|reference| |18| | |
|`DietPreference`|Diet Preference|multipicklist| |4099|0| |
|`DischargeDispositionId`|Code Set Bundle ID|reference| |18| | |
|`Duration`|Duration|double| | |6|2|
|`DurationUnitId`|Unit of Measure ID|reference| |18| | |
|`EndDate`|End Date|datetime| | | | |
|`FacilityId`|Healthcare Facility ID|reference| |18| | |
|`Id`|Clinical Encounter ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PatientId`|Account ID|reference| |18| | |
|`PreAdmissionIdentifierId`|Clinical Encounter Identifier ID|reference| |18| | |
|`PreviousFacilityId`|Healthcare Facility ID|reference| |18| | |
|`PreviousOrganizationId`|Account ID|reference| |18| | |
|`PriorityId`|Code Set Bundle ID|reference| |18| | |
|`ReadmissionCodeId`|Code Set Bundle ID|reference| |18| | |
|`RelatedClinicalEncounterId`|Clinical Encounter ID|reference| |18| | |
|`ServiceType`|Service Type|picklist| |40| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System ID|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`SpecialCourtesy`|Special Courtesy|picklist| |40| | |
|`StartDate`|Start Date|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TypeId`|Code Set Bundle ID|reference| |18| | |

## ClinicalEncounterFeed

Feed tracking for ClinicalEncounter.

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

## ClinicalEncounterHistory

History for tracked fields of ClinicalEncounter.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ClinicalEncounterId`|Clinical Encounter ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Clinical Encounter History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ClinicalEncounterShare

Sharing for ClinicalEncounter.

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

