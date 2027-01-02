---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ca916c89080dd80f3ab8dd79c8ec864eab9435417703b785fa8dc5169c56f70
title: Patient Medication Request DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-patientmedicationrequestdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationrequestdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a050a2a2e5dd36e9c5af03b90252a9dec055bc149c8558f97a2dd82c25a87775
products:
  - Data 360
---
# Patient Medication Request DMO

## Object Properties

**Object API Name:** `ssot__PatientMedicationRequest__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **HealthcarePerformerId** has a FOREIGNKEY relationship with the [Healthcare Performer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareperformerdmo-dmo.md) `Id` field.
- **FillQuantityUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **FillDurationUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **DispenserId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **DispenseIntervalUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **AllowedSubstitutionTypeCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **PerformerId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **PerformerId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PatientMedicationStatementId** has a FOREIGNKEY relationship with the [Patient Medication Statement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationstatementdmo-dmo.md) `Id` field.
- **PatientId** has a FOREIGNKEY relationship with the [Patient DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientdmo-dmo.md) `Id` field.
- **MedicationId** has a FOREIGNKEY relationship with the [Medication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicationdmo-dmo.md) `Id` field.
- **MedicationCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **MedicationAdministrationContextText** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **RequesterId** has a FOREIGNKEY relationship with the [Patient Registered Device DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientregistereddevicedmo-dmo.md) `Id` field.
- **RequesterId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **RequesterId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ReasonReferenceId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.
- **ReasonReferenceId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **ReasonCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **StatusReasonCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **SecondaryInformationSourceId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **SecondaryInformationSourceId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PreviousPatientMedicationRequestId** has a FOREIGNKEY relationship with the [Patient Medication Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationrequestdmo-dmo.md) `Id` field.
- **RelatedPatientMedicationRequestId** has a FOREIGNKEY relationship with the [Patient Medication Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationrequestdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AllowedSubstitutionTypeCodeId](#allowedsubstitutiontypecodeid)
- [CanSubstitute](#cansubstitute)
- [CarePlanId](#careplanid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [ClinicalServiceRequestId](#clinicalservicerequestid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DispenseIntervalNumber](#dispenseintervalnumber)
- [DispenseIntervalUOMId](#dispenseintervaluomid)
- [DispenserId](#dispenserid)
- [FillDurationUOMId](#filldurationuomid)
- [FillQuantityUOMId](#fillquantityuomid)
- [HealthcarePerformerId](#healthcareperformerid)
- [Id](#id)
- [IndividualId](#individualid)
- [InitialFillDurationNumber](#initialfilldurationnumber)
- [InitialFillQuantity](#initialfillquantity)
- [InternalOrganizationId](#internalorganizationid)
- [IsIgnored](#isignored)
- [IsSecondaryInformation](#issecondaryinformation)
- [KQ_AccountId](#kq_accountid)
- [KQ_AllowedSubstitutionTypeCodeId](#kq_allowedsubstitutiontypecodeid)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_DispenseIntervalUOMId](#kq_dispenseintervaluomid)
- [KQ_DispenserId](#kq_dispenserid)
- [KQ_FillDurationUOMId](#kq_filldurationuomid)
- [KQ_FillQuantityUOMId](#kq_fillquantityuomid)
- [KQ_HealthcarePerformerId](#kq_healthcareperformerid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_MedicationAdministrationContextText](#kq_medicationadministrationcontexttext)
- [KQ_MedicationCodeId](#kq_medicationcodeid)
- [KQ_MedicationId](#kq_medicationid)
- [KQ_PatientId](#kq_patientid)
- [KQ_PatientMedicationStatementId](#kq_patientmedicationstatementid)
- [KQ_PerformerId](#kq_performerid)
- [KQ_PreviousPatientMedicationRequestId](#kq_previouspatientmedicationrequestid)
- [KQ_ReasonCodeId](#kq_reasoncodeid)
- [KQ_ReasonReferenceId](#kq_reasonreferenceid)
- [KQ_RelatedPatientMedicationRequestId](#kq_relatedpatientmedicationrequestid)
- [KQ_RequesterId](#kq_requesterid)
- [KQ_SecondaryInformationSourceId](#kq_secondaryinformationsourceid)
- [KQ_StatusReasonCodeId](#kq_statusreasoncodeid)
- [MedicationAdministrationContextText](#medicationadministrationcontexttext)
- [MedicationCodeId](#medicationcodeid)
- [MedicationId](#medicationid)
- [MedicationRequestType](#medicationrequesttype)
- [Name](#name)
- [PatientId](#patientid)
- [PatientMedicationStatementId](#patientmedicationstatementid)
- [PerformerId](#performerid)
- [PerformerObject](#performerobject)
- [PerformerTypeId](#performertypeid)
- [PrescribedDate](#prescribeddate)
- [PrescriptionPeriodEnd](#prescriptionperiodend)
- [PrescriptionPeriodStart](#prescriptionperiodstart)
- [PrescriptionPriority](#prescriptionpriority)
- [PrescriptionStatus](#prescriptionstatus)
- [PreviousPatientMedicationRequestId](#previouspatientmedicationrequestid)
- [ReasonCodeId](#reasoncodeid)
- [ReasonReferenceId](#reasonreferenceid)
- [ReasonReferenceObject](#reasonreferenceobject)
- [RefillDurationNumber](#refilldurationnumber)
- [RefillQuantity](#refillquantity)
- [RefillsAllowedQuantity](#refillsallowedquantity)
- [RelatedPatientMedicationRequestId](#relatedpatientmedicationrequestid)
- [RequesterId](#requesterid)
- [RequesterObject](#requesterobject)
- [SecondaryInformationSourceId](#secondaryinformationsourceid)
- [SecondaryInformationSourceObject](#secondaryinformationsourceobject)
- [Status](#status)
- [StatusReasonCodeId](#statusreasoncodeid)
- [SubstitutionReasonCodeId](#substitutionreasoncodeid)
- [TherapyDurationUOM](#therapydurationuom)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** a person receiving or registered to receive medical treatment.

### AllowedSubstitutionTypeCodeId

- **Field API Name:** `ssot__AllowedSubstitutionTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** Whether or not substitution can or must bepart of the dispense. Based on HL7  ActSubstanceAdminSubstitutionCode. Example values: Equivalent, Brand Composition, Generic Composition.

### CanSubstitute

- **Field API Name:** `ssot__CanSubstitute__c`
- **Data Type:** BOOLEAN
- **Description:** True if the prescription can be substituted for something else.

### CarePlanId

- **Field API Name:** `ssot__CarePlanId__c`
- **Data Type:** TEXT
- **Description:** A plan or request that's  fulfilled in whole or in part by this medication request.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** An encounter is an interaction between a patient and healthcare provider(s) for the purpose of providing healthcare service(s) or assessing the health status of a patient.

### ClinicalServiceRequestId

- **Field API Name:** `ssot__ClinicalServiceRequestId__c`
- **Data Type:** TEXT
- **Description:** Service Request is a record of a request for a procedure or diagnostic or other service to be planned, proposed, or performed, as distinguished by the ServiceRequest.intent field value, with or on a patient.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DispenseIntervalNumber

- **Field API Name:** `ssot__DispenseIntervalNumber__c`
- **Data Type:** DOUBLE
- **Description:** How long between refillings of the prescription.

### DispenseIntervalUOMId

- **Field API Name:** `ssot__DispenseIntervalUOMId__c`
- **Data Type:** TEXT
- **Description:** How frequently the prescription can be refilled.

### DispenserId

- **Field API Name:** `ssot__DispenserId__c`
- **Data Type:** TEXT
- **Description:** The pharmacy or facility that dispenses the prescription.

### FillDurationUOMId

- **Field API Name:** `ssot__FillDurationUOMId__c`
- **Data Type:** TEXT
- **Description:** The measure of time between doses of a medication. For example hours or days.

### FillQuantityUOMId

- **Field API Name:** `ssot__FillQuantityUOMId__c`
- **Data Type:** TEXT
- **Description:** The units of a drug that a patient can consume. For example, pill, millilitre, or ampule.

### HealthcarePerformerId

- **Field API Name:** `ssot__HealthcarePerformerId__c`
- **Data Type:** TEXT
- **Description:** A person with a role in a patient medication event such as a doctor, nurse or relative of the patient.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PatientMedicationRequest record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** Reference to the patient the medication request is for.

### InitialFillDurationNumber

- **Field API Name:** `ssot__InitialFillDurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** How long the initial filling of the prescription is intended to last the patient.

### InitialFillQuantity

- **Field API Name:** `ssot__InitialFillQuantity__c`
- **Data Type:** DOUBLE
- **Description:** How many doses in the initial filling of the prescription.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsIgnored

- **Field API Name:** `ssot__IsIgnored__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the patient medication request is ignored (true) or not (false).

### IsSecondaryInformation

- **Field API Name:** `ssot__IsSecondaryInformation__c`
- **Data Type:** BOOLEAN
- **Description:** True if the request contains secondary information.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_AllowedSubstitutionTypeCodeId

- **Field API Name:** `KQ_AllowedSubstitutionTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AllowedSubstitutionTypeCodeId

### KQ_ClinicalEncounterId

- **Field API Name:** `KQ_ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterId

### KQ_DispenseIntervalUOMId

- **Field API Name:** `KQ_DispenseIntervalUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DispenseIntervalUOMId

### KQ_DispenserId

- **Field API Name:** `KQ_DispenserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DispenserId

### KQ_FillDurationUOMId

- **Field API Name:** `KQ_FillDurationUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FillDurationUOMId

### KQ_FillQuantityUOMId

- **Field API Name:** `KQ_FillQuantityUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FillQuantityUOMId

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

### KQ_MedicationAdministrationContextText

- **Field API Name:** `KQ_MedicationAdministrationContextText__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicationAdministrationContextText

### KQ_MedicationCodeId

- **Field API Name:** `KQ_MedicationCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicationCodeId

### KQ_MedicationId

- **Field API Name:** `KQ_MedicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicationId

### KQ_PatientId

- **Field API Name:** `KQ_PatientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientId

### KQ_PatientMedicationStatementId

- **Field API Name:** `KQ_PatientMedicationStatementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientMedicationStatementId

### KQ_PerformerId

- **Field API Name:** `KQ_PerformerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PerformerId

### KQ_PreviousPatientMedicationRequestId

- **Field API Name:** `KQ_PreviousPatientMedicationRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PreviousPatientMedicationRequestId

### KQ_ReasonCodeId

- **Field API Name:** `KQ_ReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReasonCodeId

### KQ_ReasonReferenceId

- **Field API Name:** `KQ_ReasonReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReasonReferenceId

### KQ_RelatedPatientMedicationRequestId

- **Field API Name:** `KQ_RelatedPatientMedicationRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedPatientMedicationRequestId

### KQ_RequesterId

- **Field API Name:** `KQ_RequesterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequesterId

### KQ_SecondaryInformationSourceId

- **Field API Name:** `KQ_SecondaryInformationSourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SecondaryInformationSourceId

### KQ_StatusReasonCodeId

- **Field API Name:** `KQ_StatusReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StatusReasonCodeId

### MedicationAdministrationContextText

- **Field API Name:** `ssot__MedicationAdministrationContextText__c`
- **Data Type:** TEXT
- **Description:** Required. The text content for the medication administration context of the patient medication request. Maximum size is 255 characters.

### MedicationCodeId

- **Field API Name:** `ssot__MedicationCodeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that specifies the medication requested. A record can select either a MedicationId or a MedicationCodeId, but not both.

### MedicationId

- **Field API Name:** `ssot__MedicationId__c`
- **Data Type:** TEXT
- **Description:** A medicine given to patients.

### MedicationRequestType

- **Field API Name:** `ssot__MedicationRequestType__c`
- **Data Type:** TEXT
- **Description:** Reference to the type of medication request.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of patient medication request.

### PatientId

- **Field API Name:** `ssot__PatientId__c`
- **Data Type:** TEXT
- **Description:** a person receiving or registered to receive medical treatment.

### PatientMedicationStatementId

- **Field API Name:** `ssot__PatientMedicationStatementId__c`
- **Data Type:** TEXT
- **Description:** A MedicationStatement may indicate that the patient may be taking the medication now or has taken the medication in the past or is taking the medication in the future. The source of this information can be the patient, significant other.

### PerformerId

- **Field API Name:** `ssot__PerformerId__c`
- **Data Type:** TEXT
- **Description:** The pharmacy or facility that dispenses the prescription.

### PerformerObject

- **Field API Name:** `ssot__PerformerObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Performer field record.

### PerformerTypeId

- **Field API Name:** `ssot__PerformerTypeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the performer's role. For instance, cardiologist, neurosurgeon,

### PrescribedDate

- **Field API Name:** `ssot__PrescribedDate__c`
- **Data Type:** DATETIME
- **Description:** Date when the request was prescribed.

### PrescriptionPeriodEnd

- **Field API Name:** `ssot__PrescriptionPeriodEnd__c`
- **Data Type:** DATETIME
- **Description:** The end of the period the patient should take the prescription.

### PrescriptionPeriodStart

- **Field API Name:** `ssot__PrescriptionPeriodStart__c`
- **Data Type:** DATETIME
- **Description:** The beginning of the period the patient should take the prescription.

### PrescriptionPriority

- **Field API Name:** `ssot__PrescriptionPriority__c`
- **Data Type:** TEXT
- **Description:** Values of prescription priority may include: normal, medium and high.

### PrescriptionStatus

- **Field API Name:** `ssot__PrescriptionStatus__c`
- **Data Type:** TEXT
- **Description:** Values of prescription status may include: requested, unfilled and filled.

### PreviousPatientMedicationRequestId

- **Field API Name:** `ssot__PreviousPatientMedicationRequestId__c`
- **Data Type:** TEXT
- **Description:** An earlier medication request.

### ReasonCodeId

- **Field API Name:** `ssot__ReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** The reason or the indication for ordering or not ordering the medication.

### ReasonReferenceId

- **Field API Name:** `ssot__ReasonReferenceId__c`
- **Data Type:** TEXT
- **Description:** Reference to the reason why medication requested.

### ReasonReferenceObject

- **Field API Name:** `ssot__ReasonReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Reason Reference field record.

### RefillDurationNumber

- **Field API Name:** `ssot__RefillDurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** How many units of the duration unit of measure over which refills are allowed.

### RefillQuantity

- **Field API Name:** `ssot__RefillQuantity__c`
- **Data Type:** DOUBLE
- **Description:** How many times the prescription can be refilled.

### RefillsAllowedQuantity

- **Field API Name:** `ssot__RefillsAllowedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** How many refills are authorized.

### RelatedPatientMedicationRequestId

- **Field API Name:** `ssot__RelatedPatientMedicationRequestId__c`
- **Data Type:** TEXT
- **Description:** Request to provide patient with medication.

### RequesterId

- **Field API Name:** `ssot__RequesterId__c`
- **Data Type:** TEXT
- **Description:** A person or device who requested the medication for the patient.

### RequesterObject

- **Field API Name:** `ssot__RequesterObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Requester field record.

### SecondaryInformationSourceId

- **Field API Name:** `ssot__SecondaryInformationSourceId__c`
- **Data Type:** TEXT
- **Description:** References the person who gave the information for the request. This field can't be selected if the IsSecondarySource field is set to true.

### SecondaryInformationSourceObject

- **Field API Name:** `ssot__SecondaryInformationSourceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Secondary Information Source field record.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** Reference to the current status of the medication request.

### StatusReasonCodeId

- **Field API Name:** `ssot__StatusReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that specifies the reason for the status.

### SubstitutionReasonCodeId

- **Field API Name:** `ssot__SubstitutionReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** Indicates the reason for the substitution, or why substitution must or must not be performed.

### TherapyDurationUOM

- **Field API Name:** `ssot__TherapyDurationUOM__c`
- **Data Type:** TEXT
- **Description:** How long the drug therapy is expected to last, as a unit of measure.
