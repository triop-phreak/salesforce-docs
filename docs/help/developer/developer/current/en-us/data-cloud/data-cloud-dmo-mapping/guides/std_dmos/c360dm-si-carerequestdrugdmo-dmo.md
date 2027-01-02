---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf8cf2441ce36f9e948fb9410055e0aa61331cc2ba888a390ee93f6ad04e6fc3
title: Care Request Drug DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-carerequestdrugdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestdrugdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c7cb29f6cad61592fad3de9e5690255b6289e8c4b50c0fd35c13cda5cb95732
products:
  - Data 360
---
# Care Request Drug DMO

## Object Properties

**Object API Name:** `ssot__CareRequestDrug__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TherapyDurationQuantityUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ServicingProviderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **MedicationReferenceId** has a FOREIGNKEY relationship with the [Patient Medication Statement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationstatementdmo-dmo.md) `Id` field.
- **MedicationReferenceId** has a FOREIGNKEY relationship with the [Patient Medication Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationrequestdmo-dmo.md) `Id` field.
- **MedicationCodeId** has a FOREIGNKEY relationship with the [Medication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicationdmo-dmo.md) `Id` field.
- **DrugCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **DrugCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **DispensingPharmacyId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **DispensingPharmacyId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ClinicalDeterminationReasonId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CareRequestId** has a FOREIGNKEY relationship with the [Care Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestdmo-dmo.md) `Id` field.
- **CareRequestCaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ServicingFacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **ServicingFacilityId** has a FOREIGNKEY relationship with the [Healthcare Practitioner Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarepractitionerfacilitydmo-dmo.md) `Id` field.
- **DispenserStateId** has a FOREIGNKEY relationship with the [State Province DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.md) `Id` field.
- **DispenserStateCodeId** has a FOREIGNKEY relationship with the [State Province DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.md) `Id` field.


## Fields

- [ApprovedUnitsQuantity](#approvedunitsquantity)
- [AuthorizationApprovalIdentifier](#authorizationapprovalidentifier)
- [AuthorizationReferenceIdentifier](#authorizationreferenceidentifier)
- [CareRequestCaseId](#carerequestcaseid)
- [CareRequestId](#carerequestid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalDetermination](#clinicaldetermination)
- [ClinicalDeterminationNoteText](#clinicaldeterminationnotetext)
- [ClinicalDeterminationReasonId](#clinicaldeterminationreasonid)
- [Code](#code)
- [CodeType](#codetype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DaysSupplyQuantity](#dayssupplyquantity)
- [DecisionDateTime](#decisiondatetime)
- [DeniedUnitsQuantity](#deniedunitsquantity)
- [DirectionOfUseText](#directionofusetext)
- [DispenserAddressText](#dispenseraddresstext)
- [DispenserCity](#dispensercity)
- [DispenserCountry](#dispensercountry)
- [DispenserCountryCode](#dispensercountrycode)
- [DispenserFaxNumber](#dispenserfaxnumber)
- [DispenserGeocodeAccuracy](#dispensergeocodeaccuracy)
- [DispenserIdentifier](#dispenseridentifier)
- [DispenserLatitude](#dispenserlatitude)
- [DispenserLongitude](#dispenserlongitude)
- [DispenserName](#dispensername)
- [DispenserPhoneNumber](#dispenserphonenumber)
- [DispenserPostalCode](#dispenserpostalcode)
- [DispenserStateCodeId](#dispenserstatecodeid)
- [DispenserStateId](#dispenserstateid)
- [DispenserStreetText](#dispenserstreettext)
- [DispenserTaxIdentifier](#dispensertaxidentifier)
- [DispenserVerbalNotificationDateTime](#dispenserverbalnotificationdatetime)
- [DispenserWrittenNotificationDateTime](#dispenserwrittennotificationdatetime)
- [DispensingPharmacyId](#dispensingpharmacyid)
- [DispensingPharmacyObject](#dispensingpharmacyobject)
- [DoseText](#dosetext)
- [DrugAdministrationType](#drugadministrationtype)
- [DrugCodeId](#drugcodeid)
- [DrugCodeObject](#drugcodeobject)
- [FrequencyText](#frequencytext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareRequestCaseId](#kq_carerequestcaseid)
- [KQ_CareRequestId](#kq_carerequestid)
- [KQ_ClinicalDeterminationReasonId](#kq_clinicaldeterminationreasonid)
- [KQ_DispenserStateCodeId](#kq_dispenserstatecodeid)
- [KQ_DispenserStateId](#kq_dispenserstateid)
- [KQ_DispensingPharmacyId](#kq_dispensingpharmacyid)
- [KQ_DrugCodeId](#kq_drugcodeid)
- [KQ_Id](#kq_id)
- [KQ_MedicationCodeId](#kq_medicationcodeid)
- [KQ_MedicationReferenceId](#kq_medicationreferenceid)
- [KQ_ServicingFacilityId](#kq_servicingfacilityid)
- [KQ_ServicingProviderId](#kq_servicingproviderid)
- [KQ_TherapyDurationQuantityUOMId](#kq_therapydurationquantityuomid)
- [MedicationCodeId](#medicationcodeid)
- [MedicationReferenceId](#medicationreferenceid)
- [MedicationReferenceObject](#medicationreferenceobject)
- [ModifiedCodeText](#modifiedcodetext)
- [ModifiedCodeType](#modifiedcodetype)
- [ModifiedDirectionOfUseText](#modifieddirectionofusetext)
- [ModifiedDoseText](#modifieddosetext)
- [ModifiedDrugDaysSupplyQuantity](#modifieddrugdayssupplyquantity)
- [ModifiedFrequencyText](#modifiedfrequencytext)
- [ModifiedMedicationCode](#modifiedmedicationcode)
- [ModifiedNameText](#modifiednametext)
- [ModifiedStrengthText](#modifiedstrengthtext)
- [ModifiedTherapyDurationQuantity](#modifiedtherapydurationquantity)
- [ModifiedUnitsQuantity](#modifiedunitsquantity)
- [Name](#name)
- [PrescriptionDate](#prescriptiondate)
- [PrescriptionFillDate](#prescriptionfilldate)
- [PrescriptionFillsQuantity](#prescriptionfillsquantity)
- [PrescriptionNumberText](#prescriptionnumbertext)
- [Priority](#priority)
- [RequestedUnitsQuantity](#requestedunitsquantity)
- [RequestType](#requesttype)
- [ServiceCategoryCodeText](#servicecategorycodetext)
- [ServiceCategoryText](#servicecategorytext)
- [ServicingFacilityId](#servicingfacilityid)
- [ServicingFacilityObject](#servicingfacilityobject)
- [ServicingProviderId](#servicingproviderid)
- [SourceSystem](#sourcesystem)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemModified](#sourcesystemmodified)
- [Status](#status)
- [StatusReason](#statusreason)
- [StrengthText](#strengthtext)
- [TherapyDuration](#therapyduration)
- [TherapyDurationQuantityUOMId](#therapydurationquantityuomid)

### ApprovedUnitsQuantity

- **Field API Name:** `ssot__ApprovedUnitsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Required. Approved quantity of the drug.

### AuthorizationApprovalIdentifier

- **Field API Name:** `ssot__AuthorizationApprovalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique identifier assigned to the drug on approval of the authorization request.

### AuthorizationReferenceIdentifier

- **Field API Name:** `ssot__AuthorizationReferenceIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the authorization reference identifier.

### CareRequestCaseId

- **Field API Name:** `ssot__CareRequestCaseId__c`
- **Data Type:** TEXT
- **Description:** The case related to the care request.

### CareRequestId

- **Field API Name:** `ssot__CareRequestId__c`
- **Data Type:** TEXT
- **Description:** The care request for the care request drug.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalDetermination

- **Field API Name:** `ssot__ClinicalDetermination__c`
- **Data Type:** TEXT
- **Description:** The clinical determination of the drug request.

### ClinicalDeterminationNoteText

- **Field API Name:** `ssot__ClinicalDeterminationNoteText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the clinical determination note text.

### ClinicalDeterminationReasonId

- **Field API Name:** `ssot__ClinicalDeterminationReasonId__c`
- **Data Type:** TEXT
- **Description:** The reason for the clinical determination.

### Code

- **Field API Name:** `ssot__Code__c`
- **Data Type:** TEXT
- **Description:** Code for the drug.

### CodeType

- **Field API Name:** `ssot__CodeType__c`
- **Data Type:** TEXT
- **Description:** The ID code type for the drug.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DaysSupplyQuantity

- **Field API Name:** `ssot__DaysSupplyQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Number of days to supply the drug.

### DecisionDateTime

- **Field API Name:** `ssot__DecisionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the decision date time.

### DeniedUnitsQuantity

- **Field API Name:** `ssot__DeniedUnitsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Denied quantity of the drug.

### DirectionOfUseText

- **Field API Name:** `ssot__DirectionOfUseText__c`
- **Data Type:** TEXT
- **Description:** Directions for use of the drug. Maximum size is 255 characters.

### DispenserAddressText

- **Field API Name:** `ssot__DispenserAddressText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the dispenser address text.

### DispenserCity

- **Field API Name:** `ssot__DispenserCity__c`
- **Data Type:** TEXT
- **Description:** Pharmacy city.

### DispenserCountry

- **Field API Name:** `ssot__DispenserCountry__c`
- **Data Type:** TEXT
- **Description:** Country where pharmacy is located.

### DispenserCountryCode

- **Field API Name:** `ssot__DispenserCountryCode__c`
- **Data Type:** TEXT
- **Description:** Country where pharmacy is located.

### DispenserFaxNumber

- **Field API Name:** `ssot__DispenserFaxNumber__c`
- **Data Type:** TEXT
- **Description:** Pharmacy fax number.

### DispenserGeocodeAccuracy

- **Field API Name:** `ssot__DispenserGeocodeAccuracy__c`
- **Data Type:** TEXT
- **Description:** Accuracy Type provides more information about an Address or Geographic Region's Latitude & Longitude attributes.  For example, Zip/Postal Code means that the latitude and longitude indicate the point at the center of the ZIP or postal code area for an add.

### DispenserIdentifier

- **Field API Name:** `ssot__DispenserIdentifier__c`
- **Data Type:** TEXT
- **Description:** ID for the pharmacy.

### DispenserLatitude

- **Field API Name:** `ssot__DispenserLatitude__c`
- **Data Type:** DOUBLE
- **Description:** Pharmacy latitude.

### DispenserLongitude

- **Field API Name:** `ssot__DispenserLongitude__c`
- **Data Type:** DOUBLE
- **Description:** Pharmacy longitude.

### DispenserName

- **Field API Name:** `ssot__DispenserName__c`
- **Data Type:** TEXT
- **Description:** ID for the pharmacy.

### DispenserPhoneNumber

- **Field API Name:** `ssot__DispenserPhoneNumber__c`
- **Data Type:** TEXT
- **Description:** Pharmacy phone number.

### DispenserPostalCode

- **Field API Name:** `ssot__DispenserPostalCode__c`
- **Data Type:** TEXT
- **Description:** Pharmacy postal code.

### DispenserStateCodeId

- **Field API Name:** `ssot__DispenserStateCodeId__c`
- **Data Type:** TEXT
- **Description:** State where pharmacy is located.

### DispenserStateId

- **Field API Name:** `ssot__DispenserStateId__c`
- **Data Type:** TEXT
- **Description:** State where the pharmacy is located.

### DispenserStreetText

- **Field API Name:** `ssot__DispenserStreetText__c`
- **Data Type:** TEXT
- **Description:** The text content for the dispenser street of the care request drug. Maximum size is 255 characters.

### DispenserTaxIdentifier

- **Field API Name:** `ssot__DispenserTaxIdentifier__c`
- **Data Type:** TEXT
- **Description:** Pharmacy tax identification number.

### DispenserVerbalNotificationDateTime

- **Field API Name:** `ssot__DispenserVerbalNotificationDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the pharmacy or pharmacy benefit manager was contacted verbally.

### DispenserWrittenNotificationDateTime

- **Field API Name:** `ssot__DispenserWrittenNotificationDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the pharmacy or pharmacy benefit manager was notified in writing or electronically.

### DispensingPharmacyId

- **Field API Name:** `ssot__DispensingPharmacyId__c`
- **Data Type:** TEXT
- **Description:** The pharmacy that dispenses the drug.

### DispensingPharmacyObject

- **Field API Name:** `ssot__DispensingPharmacyObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Dispensing Pharmacy Id field.

### DoseText

- **Field API Name:** `ssot__DoseText__c`
- **Data Type:** TEXT
- **Description:** Dose of the drug. Maximum size is 255 characters.

### DrugAdministrationType

- **Field API Name:** `ssot__DrugAdministrationType__c`
- **Data Type:** TEXT
- **Description:** The setting where the drug is administered to the patient. Possible values are: - Community - Discharge - Inpatient - Outpatient Maximum size is 255 characters.

### DrugCodeId

- **Field API Name:** `ssot__DrugCodeId__c`
- **Data Type:** TEXT
- **Description:** The code set that defines the requested drug.

### DrugCodeObject

- **Field API Name:** `ssot__DrugCodeObject__c`
- **Data Type:** TEXT
- **Description:** Name of the object of the record of the Drug Code Id field.

### FrequencyText

- **Field API Name:** `ssot__FrequencyText__c`
- **Data Type:** TEXT
- **Description:** Frequency of the drug. Maximum size is 255 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareRequestDrug record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareRequestCaseId

- **Field API Name:** `KQ_CareRequestCaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareRequestCaseId

### KQ_CareRequestId

- **Field API Name:** `KQ_CareRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareRequestId

### KQ_ClinicalDeterminationReasonId

- **Field API Name:** `KQ_ClinicalDeterminationReasonId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalDeterminationReasonId

### KQ_DispenserStateCodeId

- **Field API Name:** `KQ_DispenserStateCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DispenserStateCodeId

### KQ_DispenserStateId

- **Field API Name:** `KQ_DispenserStateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DispenserStateId

### KQ_DispensingPharmacyId

- **Field API Name:** `KQ_DispensingPharmacyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DispensingPharmacyId

### KQ_DrugCodeId

- **Field API Name:** `KQ_DrugCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DrugCodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MedicationCodeId

- **Field API Name:** `KQ_MedicationCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicationCodeId

### KQ_MedicationReferenceId

- **Field API Name:** `KQ_MedicationReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicationReferenceId

### KQ_ServicingFacilityId

- **Field API Name:** `KQ_ServicingFacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServicingFacilityId

### KQ_ServicingProviderId

- **Field API Name:** `KQ_ServicingProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServicingProviderId

### KQ_TherapyDurationQuantityUOMId

- **Field API Name:** `KQ_TherapyDurationQuantityUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TherapyDurationQuantityUOMId

### MedicationCodeId

- **Field API Name:** `ssot__MedicationCodeId__c`
- **Data Type:** TEXT
- **Description:** The code of the care request drug.

### MedicationReferenceId

- **Field API Name:** `ssot__MedicationReferenceId__c`
- **Data Type:** TEXT
- **Description:** The medication request or statement associated with the requested drug. This field is a polymorphic relationship field. Maximum size is 15 characters.

### MedicationReferenceObject

- **Field API Name:** `ssot__MedicationReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Medication Reference field record id.

### ModifiedCodeText

- **Field API Name:** `ssot__ModifiedCodeText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the modified code text.

### ModifiedCodeType

- **Field API Name:** `ssot__ModifiedCodeType__c`
- **Data Type:** TEXT
- **Description:** The ID code type for the modified drug.

### ModifiedDirectionOfUseText

- **Field API Name:** `ssot__ModifiedDirectionOfUseText__c`
- **Data Type:** TEXT
- **Description:** Directions for use of the modified drug. Maximum size is 255 characters.

### ModifiedDoseText

- **Field API Name:** `ssot__ModifiedDoseText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the modified dose text.

### ModifiedDrugDaysSupplyQuantity

- **Field API Name:** `ssot__ModifiedDrugDaysSupplyQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Number of days of supply for the modified drug.

### ModifiedFrequencyText

- **Field API Name:** `ssot__ModifiedFrequencyText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the modified frequency text.

### ModifiedMedicationCode

- **Field API Name:** `ssot__ModifiedMedicationCode__c`
- **Data Type:** TEXT
- **Description:** What medication was taken as a modification to an earlier choice. Set of codes for it. Based on HL7 medication-codes. For example 747006 for Oxamniquine.

### ModifiedNameText

- **Field API Name:** `ssot__ModifiedNameText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the modified name text.

### ModifiedStrengthText

- **Field API Name:** `ssot__ModifiedStrengthText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the modified strength text.

### ModifiedTherapyDurationQuantity

- **Field API Name:** `ssot__ModifiedTherapyDurationQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the quantity for this record.

### ModifiedUnitsQuantity

- **Field API Name:** `ssot__ModifiedUnitsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Modified quantity of the drug.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the drug.

### PrescriptionDate

- **Field API Name:** `ssot__PrescriptionDate__c`
- **Data Type:** DATEONLY
- **Description:** Date for the prescription.

### PrescriptionFillDate

- **Field API Name:** `ssot__PrescriptionFillDate__c`
- **Data Type:** DATEONLY
- **Description:** Number of fills for the prescription.

### PrescriptionFillsQuantity

- **Field API Name:** `ssot__PrescriptionFillsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Number of fills for the prescription.

### PrescriptionNumberText

- **Field API Name:** `ssot__PrescriptionNumberText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the prescription number text.

### Priority

- **Field API Name:** `ssot__Priority__c`
- **Data Type:** TEXT
- **Description:** The priority of the authorization for the requested drug.

### RequestedUnitsQuantity

- **Field API Name:** `ssot__RequestedUnitsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Quantity of the drug.

### RequestType

- **Field API Name:** `ssot__RequestType__c`
- **Data Type:** TEXT
- **Description:** The type of drug request.

### ServiceCategoryCodeText

- **Field API Name:** `ssot__ServiceCategoryCodeText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the service category code text.

### ServiceCategoryText

- **Field API Name:** `ssot__ServiceCategoryText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the service category text.

### ServicingFacilityId

- **Field API Name:** `ssot__ServicingFacilityId__c`
- **Data Type:** TEXT
- **Description:** The facility where a patient receives service of the requested drug.

### ServicingFacilityObject

- **Field API Name:** `ssot__ServicingFacilityObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the servicing facility record id.

### ServicingProviderId

- **Field API Name:** `ssot__ServicingProviderId__c`
- **Data Type:** TEXT
- **Description:** The healthcare provider who provides the service of the requested drug.

### SourceSystem

- **Field API Name:** `ssot__SourceSystem__c`
- **Data Type:** TEXT
- **Description:** System from which this request was sourced.

### SourceSystemIdentifier

- **Field API Name:** `ssot__SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** ID of the system from which the request was sourced.

### SourceSystemModified

- **Field API Name:** `ssot__SourceSystemModified__c`
- **Data Type:** DATETIME
- **Description:** Timestamp of the most recent update from the source system.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The authorization status of the requested drug.

### StatusReason

- **Field API Name:** `ssot__StatusReason__c`
- **Data Type:** TEXT
- **Description:** The reason for assigning the authorization status to the requested drug.

### StrengthText

- **Field API Name:** `ssot__StrengthText__c`
- **Data Type:** TEXT
- **Description:** Strength of the drug. Maximum size is 255 characters.

### TherapyDuration

- **Field API Name:** `ssot__TherapyDuration__c`
- **Data Type:** DOUBLE
- **Description:** Duration of therapy for the drug.

### TherapyDurationQuantityUOMId

- **Field API Name:** `ssot__TherapyDurationQuantityUOMId__c`
- **Data Type:** TEXT
- **Description:** Duration of therapy for the requested drug.
