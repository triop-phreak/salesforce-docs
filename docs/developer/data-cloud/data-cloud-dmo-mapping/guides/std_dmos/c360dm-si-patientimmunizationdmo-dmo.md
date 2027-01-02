---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 022f1bad5153f7e3c4de5a86ab86f951ac7dcb32f1c00113abeab8c5e82a36c5
title: Patient Immunization DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-patientimmunizationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientimmunizationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 440a48446137a276d3778d6530f5b6b1b03e4f174e5f3c9663c511835ea26b2f
products:
  - Data 360
---
# Patient Immunization DMO

A record of a vaccine or immunization administered to a patient, including administration date, dosage, and status.

## Object Properties

**Object API Name:** `ssot__PatientImmunization__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReasonCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **PatientMedicationRequestId** has a FOREIGNKEY relationship with the [Patient Medication Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationrequestdmo-dmo.md) `Id` field.
- **PatientId** has a FOREIGNKEY relationship with the [Patient DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientdmo-dmo.md) `Id` field.
- **PatientHealthConditionId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.
- **MedicationId** has a FOREIGNKEY relationship with the [Medication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicationdmo-dmo.md) `Id` field.
- **InformationSourceCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **HealthcarePerformerId** has a FOREIGNKEY relationship with the [Healthcare Performer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareperformerdmo-dmo.md) `Id` field.
- **VaccineCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **TargetDiseaseCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **SubpotencyReasonCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **StatusReasonCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **SiteOfAdministrationCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **RouteCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **DoseUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **DiagnosticSummaryId** has a FOREIGNKEY relationship with the [Diagnostic Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diagnosticsummarydmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **HealthcareFacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **CareObservationId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AdministeredDateTime](#administereddatetime)
- [CareObservationId](#careobservationid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [CurrentDoseQuantityText](#currentdosequantitytext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiagnosisCode](#diagnosiscode)
- [DiagnosticSummaryId](#diagnosticsummaryid)
- [DoseNumber](#dosenumber)
- [DoseUnitId](#doseunitid)
- [ExpirationDate](#expirationdate)
- [HealthcareFacilityId](#healthcarefacilityid)
- [HealthcarePerformerId](#healthcareperformerid)
- [Id](#id)
- [ImmunizationRecommendation](#immunizationrecommendation)
- [ImmunizationStatus](#immunizationstatus)
- [IndividualId](#individualid)
- [InformationSourceCodeId](#informationsourcecodeid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_DiagnosticSummaryId](#kq_diagnosticsummaryid)
- [KQ_DoseUnitId](#kq_doseunitid)
- [KQ_HealthcareFacilityId](#kq_healthcarefacilityid)
- [KQ_HealthcarePerformerId](#kq_healthcareperformerid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_InformationSourceCodeId](#kq_informationsourcecodeid)
- [KQ_MedicationId](#kq_medicationid)
- [KQ_PatientHealthConditionId](#kq_patienthealthconditionid)
- [KQ_PatientId](#kq_patientid)
- [KQ_PatientMedicationRequestId](#kq_patientmedicationrequestid)
- [KQ_ReasonCodeId](#kq_reasoncodeid)
- [KQ_RouteCodeId](#kq_routecodeid)
- [KQ_SiteOfAdministrationCodeId](#kq_siteofadministrationcodeid)
- [KQ_StatusReasonCodeId](#kq_statusreasoncodeid)
- [KQ_SubpotencyReasonCodeId](#kq_subpotencyreasoncodeid)
- [KQ_TargetDiseaseCodeId](#kq_targetdiseasecodeid)
- [KQ_VaccineCodeId](#kq_vaccinecodeid)
- [LotNumberText](#lotnumbertext)
- [Manufacturer](#manufacturer)
- [MedicationId](#medicationid)
- [MedicationMethodOfAdministration](#medicationmethodofadministration)
- [Name](#name)
- [PatientHealthConditionId](#patienthealthconditionid)
- [PatientId](#patientid)
- [PatientMedicationRequestId](#patientmedicationrequestid)
- [ReasonCodeId](#reasoncodeid)
- [RecommendedDosesText](#recommendeddosestext)
- [RecommendingAuthorityText](#recommendingauthoritytext)
- [RecordedDateTime](#recordeddatetime)
- [RouteCodeId](#routecodeid)
- [SiteOfAdministrationCodeId](#siteofadministrationcodeid)
- [StatusReasonCodeId](#statusreasoncodeid)
- [SubpotencyReasonCodeId](#subpotencyreasoncodeid)
- [TargetDiseaseCodeId](#targetdiseasecodeid)
- [VaccinationDate](#vaccinationdate)
- [VaccinationPeriodText](#vaccinationperiodtext)
- [VaccineCodeId](#vaccinecodeid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** a person receiving or registered to receive medical treatment.

### AdministeredDateTime

- **Field API Name:** `ssot__AdministeredDateTime__c`
- **Data Type:** DATETIME
- **Description:** When was the vaccine administered to patient.

### CareObservationId

- **Field API Name:** `ssot__CareObservationId__c`
- **Data Type:** TEXT
- **Description:** An observed state about a patient.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** An encounter is an interaction between a patient and healthcare provider(s) for the purpose of providing healthcare service(s) or assessing the health status of a patient.

### CurrentDoseQuantityText

- **Field API Name:** `ssot__CurrentDoseQuantityText__c`
- **Data Type:** TEXT
- **Description:** Quantity of drug administered for the immunization.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiagnosisCode

- **Field API Name:** `ssot__DiagnosisCode__c`
- **Data Type:** TEXT
- **Description:** The translation of written descriptions of diseases, illnesses and injuries into codes from a particular classification. Diagnosis codes are used as part of the clinical coding process. Standards for diagnosis code include ICD-9 and ICD-10.

### DiagnosticSummaryId

- **Field API Name:** `ssot__DiagnosticSummaryId__c`
- **Data Type:** TEXT
- **Description:** Description of patient medical condition and administration of the immunization.

### DoseNumber

- **Field API Name:** `ssot__DoseNumber__c`
- **Data Type:** DOUBLE
- **Description:** Quantity of drug administered for the immunization in total.

### DoseUnitId

- **Field API Name:** `ssot__DoseUnitId__c`
- **Data Type:** TEXT
- **Description:** Values of Medication Method of Administration may include oral, intravenous, subcutaneous.

### ExpirationDate

- **Field API Name:** `ssot__ExpirationDate__c`
- **Data Type:** DATETIME
- **Description:** Date when the immunization expires.

### HealthcareFacilityId

- **Field API Name:** `ssot__HealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** A physical facility where medical care is given or pharmaceuticals are dispensed.

### HealthcarePerformerId

- **Field API Name:** `ssot__HealthcarePerformerId__c`
- **Data Type:** TEXT
- **Description:** A person with a role in a patient medication event such as a doctor, nurse or relative of the patient.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PatientImmunization record. Maximum size is 36 characters.

### ImmunizationRecommendation

- **Field API Name:** `ssot__ImmunizationRecommendation__c`
- **Data Type:** TEXT
- **Description:** The medical advice of an authority relative to this immunization.

### ImmunizationStatus

- **Field API Name:** `ssot__ImmunizationStatus__c`
- **Data Type:** TEXT
- **Description:** Values of Immunization Status may include: partially immunized or fully immunized.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** Reference to the indivdiaul that's  getting the immunization.

### InformationSourceCodeId

- **Field API Name:** `ssot__InformationSourceCodeId__c`
- **Data Type:** TEXT
- **Description:** Origin of information about the patient immunization, for example the clinic where it was administered or patient reported.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_ClinicalEncounterId

- **Field API Name:** `KQ_ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterId

### KQ_DiagnosticSummaryId

- **Field API Name:** `KQ_DiagnosticSummaryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiagnosticSummaryId

### KQ_DoseUnitId

- **Field API Name:** `KQ_DoseUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DoseUnitId

### KQ_HealthcareFacilityId

- **Field API Name:** `KQ_HealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareFacilityId

### KQ_HealthcarePerformerId

- **Field API Name:** `KQ_HealthcarePerformerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcarePerformerId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_InformationSourceCodeId

- **Field API Name:** `KQ_InformationSourceCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InformationSourceCodeId

### KQ_MedicationId

- **Field API Name:** `KQ_MedicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicationId

### KQ_PatientHealthConditionId

- **Field API Name:** `KQ_PatientHealthConditionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientHealthConditionId

### KQ_PatientId

- **Field API Name:** `KQ_PatientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientId

### KQ_PatientMedicationRequestId

- **Field API Name:** `KQ_PatientMedicationRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientMedicationRequestId

### KQ_ReasonCodeId

- **Field API Name:** `KQ_ReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReasonCodeId

### KQ_RouteCodeId

- **Field API Name:** `KQ_RouteCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RouteCodeId

### KQ_SiteOfAdministrationCodeId

- **Field API Name:** `KQ_SiteOfAdministrationCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SiteOfAdministrationCodeId

### KQ_StatusReasonCodeId

- **Field API Name:** `KQ_StatusReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StatusReasonCodeId

### KQ_SubpotencyReasonCodeId

- **Field API Name:** `KQ_SubpotencyReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubpotencyReasonCodeId

### KQ_TargetDiseaseCodeId

- **Field API Name:** `KQ_TargetDiseaseCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TargetDiseaseCodeId

### KQ_VaccineCodeId

- **Field API Name:** `KQ_VaccineCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VaccineCodeId

### LotNumberText

- **Field API Name:** `ssot__LotNumberText__c`
- **Data Type:** TEXT
- **Description:** An identification number assigned to a particular quantity or lot of material from a single manufacturer.

### Manufacturer

- **Field API Name:** `ssot__Manufacturer__c`
- **Data Type:** TEXT
- **Description:** Name of vaccine/drug manufacturer.

### MedicationId

- **Field API Name:** `ssot__MedicationId__c`
- **Data Type:** TEXT
- **Description:** A medicine given to patients.

### MedicationMethodOfAdministration

- **Field API Name:** `ssot__MedicationMethodOfAdministration__c`
- **Data Type:** TEXT
- **Description:** A route of administration in pharmacology and toxicology is the path by which a drug, fluid, poison, or other substance is taken into the body.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a patient immunization, for example Jane Doe's measles immunization.

### PatientHealthConditionId

- **Field API Name:** `ssot__PatientHealthConditionId__c`
- **Data Type:** TEXT
- **Description:** Details about a patients health. For example, weak heart.

### PatientId

- **Field API Name:** `ssot__PatientId__c`
- **Data Type:** TEXT
- **Description:** a person receiving or registered to receive medical treatment.

### PatientMedicationRequestId

- **Field API Name:** `ssot__PatientMedicationRequestId__c`
- **Data Type:** TEXT
- **Description:** Reference to the patient request that's  reason for the dosage described.

### ReasonCodeId

- **Field API Name:** `ssot__ReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the reason for the immunization.

### RecommendedDosesText

- **Field API Name:** `ssot__RecommendedDosesText__c`
- **Data Type:** TEXT
- **Description:** A textual description of the doses recommended for this vaccination.

### RecommendingAuthorityText

- **Field API Name:** `ssot__RecommendingAuthorityText__c`
- **Data Type:** TEXT
- **Description:** The name of an entity such as a government agency that recommends this vaccination.

### RecordedDateTime

- **Field API Name:** `ssot__RecordedDateTime__c`
- **Data Type:** DATETIME
- **Description:** When was the distribution of the vaccine recorded.

### RouteCodeId

- **Field API Name:** `ssot__RouteCodeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the route followed in the vaccine administration.

### SiteOfAdministrationCodeId

- **Field API Name:** `ssot__SiteOfAdministrationCodeId__c`
- **Data Type:** TEXT
- **Description:** Where on the patient's body a medication was administered, based on HL7 immunization-site. Example values: LA for Left Arm and RA for Right Arm.

### StatusReasonCodeId

- **Field API Name:** `ssot__StatusReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the reason for the status of the vaccination.

### SubpotencyReasonCodeId

- **Field API Name:** `ssot__SubpotencyReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** An explanation for why a subpotent immunization was administered.

### TargetDiseaseCodeId

- **Field API Name:** `ssot__TargetDiseaseCodeId__c`
- **Data Type:** TEXT
- **Description:** the system-defined code that represents the disease that was targeted in the immunization.

### VaccinationDate

- **Field API Name:** `ssot__VaccinationDate__c`
- **Data Type:** DATEONLY
- **Description:** When the vaccination was administered.

### VaccinationPeriodText

- **Field API Name:** `ssot__VaccinationPeriodText__c`
- **Data Type:** TEXT
- **Description:** The recommended period of time between doses of a multi-dose vaccine.

### VaccineCodeId

- **Field API Name:** `ssot__VaccineCodeId__c`
- **Data Type:** TEXT
- **Description:** An example of a vaccine code is Z00.121, in the ICD-10 standard, for a well-child vaccination.
