---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55532cd62a3c9ef741105bccdf32f824b8292aa730d6bb8102a4db53847b6c38
title: CareRequestDrug
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-carerequestdrug.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-carerequestdrug.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 266ae6b59b74432d5ee57af0085b6ceab6f73b750eaafed035353675370480df
products:
  - Salesforce Platform
---

# CareRequestDrug

Represents the details of a requested drug including name, strength, frequency, and instructions for administration. One or more drug requests can be associated with a care request.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CareRequestDrug in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApprovedUnits`|Approved Units|int|9| | | |
|`AssertionIdentifier`|Assertion Identifier|string| |255| | |
|`AuthApprovalIdentifier`|Authorization Approval Identifier|string| |255| | |
|`AuthorizationRefIdentifier`|Authorization Reference Identifier|string| |255| | |
|`CareRequestCaseId`|Case ID|reference| |18| | |
|`CareRequestId`|Care Request ID|reference| |18| | |
|`ClinicalDetermination`|Clinical Determination|picklist| |40| | |
|`ClinicalDeterminationNote`|Clinical Determination Note|textarea| |32000| | |
|`ClinicalDeterminationReasonId`|Code Set ID|reference| |18| | |
|`Code`|Code|string| |32| | |
|`CodeType`|Code Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DaysSupply`|Days Supply|int|9| | | |
|`DecisionDate`|Decision Date|datetime| | | | |
|`DeniedUnits`|Denied Units|int|9| | | |
|`DispenserAddress`|Dispenser Address|address| | | | |
|`DispenserCity`|Dispenser City|string| |40| | |
|`DispenserCountry`|Dispenser Country|string| |80| | |
|`DispenserFaxNumber`|Dispenser Fax Number|phone| |40| | |
|`DispenserGeocodeAccuracy`|Dispenser Geocode Accuracy|picklist| |40| | |
|`DispenserIdentifier`|Dispenser ID|string| |32| | |
|`DispenserLatitude`|Dispenser Latitude|double| | |18|15|
|`DispenserLongitude`|Dispenser Longitude|double| | |18|15|
|`DispenserName`|Dispenser Name|string| |255| | |
|`DispenserPhoneNumber`|Dispenser Phone Number|phone| |40| | |
|`DispenserPostalCode`|Dispenser Postal Code|string| |20| | |
|`DispenserState`|Dispenser State|string| |80| | |
|`DispenserStreet`|Dispenser Street|textarea| |255| | |
|`DispenserTaxIdentifier`|Dispenser Tax ID|string| |32| | |
|`DispenserVerbalNotificationDateTime`|Dispenser Verbal Notification Date|datetime| | | | |
|`DispenserWrittenNotificationDateTime`|Dispenser Written Notification Date|datetime| | | | |
|`DispensingPharmacyId`|Dispensing Pharmacy ID|reference| |18| | |
|`Dose`|Dose|string| |255| | |
|`DrugAdministrationSetting`|Drug Administration Setting|picklist| |40| | |
|`DrugCodeId`|Drug Code ID|reference| |18| | |
|`Frequency`|Frequency|string| |255| | |
|`Id`|Care Request Drug ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MedicationCodeId`|Medication ID|reference| |18| | |
|`MedicationRefObjectId`|Medication Reference Object ID|reference| |18| | |
|`ModifiedCode`|Modified Code|string| |32| | |
|`ModifiedCodeType`|Modified Code Type|picklist| |40| | |
|`ModifiedDaysSupply`|Modified Days Supply|int|9| | | |
|`ModifiedDose`|Modified Dose|string| |255| | |
|`ModifiedFrequency`|Modified Frequency|string| |255| | |
|`ModifiedName`|Modified Name|string| |255| | |
|`ModifiedSig`|Modified Sig|textarea| |32000| | |
|`ModifiedStrength`|Modified Strength|string| |255| | |
|`ModifiedTherapyDuration`|Modified Therapy Duration|int|9| | | |
|`ModifiedUnits`|Modified Units|int|9| | | |
|`Name`|Name|string| |255| | |
|`PrescriptionDate`|Prescription Date|date| | | | |
|`PrescriptionFillDate`|Prescription Fill Date|date| | | | |
|`PrescriptionFills`|Prescription Fill|int|9| | | |
|`PrescriptionNumber`|Prescription Number|string| |32| | |
|`Priority`|Priority|picklist| |40| | |
|`RequestType`|Request Type|picklist| |40| | |
|`RequiredResponseCount`|Required Response Count|int|9| | | |
|`ResponseDateTime`|Response Date|datetime| | | | |
|`ServiceCategory`|Service Category|string| |255| | |
|`ServiceCategoryCode`|Service Category Code|string| |32| | |
|`ServicingFacilityId`|Servicing Facility ID|reference| |18| | |
|`ServicingProviderId`|Healthcare Provider ID|reference| |18| | |
|`Sig`|Sig|textarea| |32000| | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`StatusCodeId`|Code Set Bundle ID|reference| |18| | |
|`StatusReason`|Status Reason|picklist| |40| | |
|`Strength`|Strength|string| |255| | |
|`SubmittedDateTime`|Submitted Date|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TherapyDuration`|Therapy Duration|int|9| | | |
|`TransactionNumber`|Transaction Number|int|9| | | |
|`Units`|Units|int|9| | | |

## CareRequestDrugFeed

Feed tracking for CareRequestDrug.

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

## CareRequestDrugHistory

History for tracked fields of CareRequestDrug.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CareRequestDrugId`|Care Request Drug ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Care Request Drug History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

