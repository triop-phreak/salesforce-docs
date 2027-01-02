---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 992c199b3a6d73a13df8c36d529319dfd2085be6154c0582a19129195ae52a23
title: Clinical Encounter DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-clinicalencounterdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71af0fd9d81a468b603845be416ccee0b211fb670119fc628982ecbafb35167c
products:
  - Data 360
---
# Clinical Encounter DMO

## Object Properties

**Object API Name:** `ssot__ClinicalEncounter__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ClinicalEncounterPriorityId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ReadmissionCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **PreviousOrganizationId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PreAdmissionIdentifierId** has a FOREIGNKEY relationship with the [Clinical Encounter Identifier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounteridentifierdmo-dmo.md) `Id` field.
- **PatientId** has a FOREIGNKEY relationship with the [Patient DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientdmo-dmo.md) `Id` field.
- **EncounterDurationUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **DestinationOrganizationId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ClinicalEnctrDchgDispositionId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ClinicalEncounterTypeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **UnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ServiceAppointmentId** has a FOREIGNKEY relationship with the [Service Appointment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceappointmentdmo-dmo.md) `Id` field.
- **DestinationFacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **PreviousFacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **HealthcareFacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **DestinationLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **PreviousLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **RelatedClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AdmissionSource](#admissionsource)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterCategory](#clinicalencountercategory)
- [ClinicalEncounterPriorityId](#clinicalencounterpriorityid)
- [ClinicalEncounterServiceType](#clinicalencounterservicetype)
- [ClinicalEncounterStatus](#clinicalencounterstatus)
- [ClinicalEncounterTypeId](#clinicalencountertypeid)
- [ClinicalEnctrDchgDispositionId](#clinicalenctrdchgdispositionid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DestinationFacilityId](#destinationfacilityid)
- [DestinationLocationId](#destinationlocationid)
- [DestinationOrganizationId](#destinationorganizationid)
- [DietPreference](#dietpreference)
- [EncounterDurationNumber](#encounterdurationnumber)
- [EncounterDurationUOMId](#encounterdurationuomid)
- [EndDate](#enddate)
- [FacilityName](#facilityname)
- [HealthcareFacilityId](#healthcarefacilityid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ClinicalEncounterPriorityId](#kq_clinicalencounterpriorityid)
- [KQ_ClinicalEncounterTypeId](#kq_clinicalencountertypeid)
- [KQ_ClinicalEnctrDchgDispositionId](#kq_clinicalenctrdchgdispositionid)
- [KQ_DestinationFacilityId](#kq_destinationfacilityid)
- [KQ_DestinationLocationId](#kq_destinationlocationid)
- [KQ_DestinationOrganizationId](#kq_destinationorganizationid)
- [KQ_EncounterDurationUOMId](#kq_encounterdurationuomid)
- [KQ_HealthcareFacilityId](#kq_healthcarefacilityid)
- [KQ_Id](#kq_id)
- [KQ_PatientId](#kq_patientid)
- [KQ_PreAdmissionIdentifierId](#kq_preadmissionidentifierid)
- [KQ_PreviousFacilityId](#kq_previousfacilityid)
- [KQ_PreviousLocationId](#kq_previouslocationid)
- [KQ_PreviousOrganizationId](#kq_previousorganizationid)
- [KQ_ReadmissionCodeId](#kq_readmissioncodeid)
- [KQ_RelatedClinicalEncounterId](#kq_relatedclinicalencounterid)
- [KQ_ServiceAppointmentId](#kq_serviceappointmentid)
- [KQ_UnitOfMeasureId](#kq_unitofmeasureid)
- [Name](#name)
- [PatientId](#patientid)
- [PreAdmissionIdentifierId](#preadmissionidentifierid)
- [PreviousFacilityId](#previousfacilityid)
- [PreviousLocationId](#previouslocationid)
- [PreviousOrganizationId](#previousorganizationid)
- [ReadmissionCodeId](#readmissioncodeid)
- [RelatedClinicalEncounterId](#relatedclinicalencounterid)
- [ServiceAppointmentId](#serviceappointmentid)
- [SpecialCourtesy](#specialcourtesy)
- [StartDate](#startdate)
- [UnitOfMeasureId](#unitofmeasureid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** a person receiving or registered to receive medical treatment.

### AdmissionSource

- **Field API Name:** `ssot__AdmissionSource__c`
- **Data Type:** TEXT
- **Description:** The source of the admission.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Case record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterCategory

- **Field API Name:** `ssot__ClinicalEncounterCategory__c`
- **Data Type:** TEXT
- **Description:** The classification of the encounter.

### ClinicalEncounterPriorityId

- **Field API Name:** `ssot__ClinicalEncounterPriorityId__c`
- **Data Type:** TEXT
- **Description:** The priority associated with the urgency of the encounter.

### ClinicalEncounterServiceType

- **Field API Name:** `ssot__ClinicalEncounterServiceType__c`
- **Data Type:** TEXT
- **Description:** The classification of the type of service.

### ClinicalEncounterStatus

- **Field API Name:** `ssot__ClinicalEncounterStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the patient encounter.

### ClinicalEncounterTypeId

- **Field API Name:** `ssot__ClinicalEncounterTypeId__c`
- **Data Type:** TEXT
- **Description:** The type of the encounter.

### ClinicalEnctrDchgDispositionId

- **Field API Name:** `ssot__ClinicalEnctrDchgDispositionId__c`
- **Data Type:** TEXT
- **Description:** The status or location of the patient after discharge. For example, whether the patient is returning home, sent to palliative care, deceased, and so on.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DestinationFacilityId

- **Field API Name:** `ssot__DestinationFacilityId__c`
- **Data Type:** TEXT
- **Description:** The healthcare facility to which the patient is discharged.

### DestinationLocationId

- **Field API Name:** `ssot__DestinationLocationId__c`
- **Data Type:** TEXT
- **Description:** The location to which the patient is discharged.

### DestinationOrganizationId

- **Field API Name:** `ssot__DestinationOrganizationId__c`
- **Data Type:** TEXT
- **Description:** The organization to which the patient is discharged.

### DietPreference

- **Field API Name:** `ssot__DietPreference__c`
- **Data Type:** TEXT
- **Description:** The diet preferences of the patient.

### EncounterDurationNumber

- **Field API Name:** `ssot__EncounterDurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The duration of the patient encounter, in the given unit of measure.

### EncounterDurationUOMId

- **Field API Name:** `ssot__EncounterDurationUOMId__c`
- **Data Type:** TEXT
- **Description:** The unit of measurement for the encounter duration.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** The date on which the encounter ended.

### FacilityName

- **Field API Name:** `ssot__FacilityName__c`
- **Data Type:** TEXT
- **Description:** Name of the healthcare facility where the encounter took place.

### HealthcareFacilityId

- **Field API Name:** `ssot__HealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** The facility where the encounter took place.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClinicalEncounter record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ClinicalEncounterPriorityId

- **Field API Name:** `KQ_ClinicalEncounterPriorityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterPriorityId

### KQ_ClinicalEncounterTypeId

- **Field API Name:** `KQ_ClinicalEncounterTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterTypeId

### KQ_ClinicalEnctrDchgDispositionId

- **Field API Name:** `KQ_ClinicalEnctrDchgDispositionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEnctrDchgDispositionId

### KQ_DestinationFacilityId

- **Field API Name:** `KQ_DestinationFacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DestinationFacilityId

### KQ_DestinationLocationId

- **Field API Name:** `KQ_DestinationLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DestinationLocationId

### KQ_DestinationOrganizationId

- **Field API Name:** `KQ_DestinationOrganizationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DestinationOrganizationId

### KQ_EncounterDurationUOMId

- **Field API Name:** `KQ_EncounterDurationUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EncounterDurationUOMId

### KQ_HealthcareFacilityId

- **Field API Name:** `KQ_HealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareFacilityId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PatientId

- **Field API Name:** `KQ_PatientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientId

### KQ_PreAdmissionIdentifierId

- **Field API Name:** `KQ_PreAdmissionIdentifierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PreAdmissionIdentifierId

### KQ_PreviousFacilityId

- **Field API Name:** `KQ_PreviousFacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PreviousFacilityId

### KQ_PreviousLocationId

- **Field API Name:** `KQ_PreviousLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PreviousLocationId

### KQ_PreviousOrganizationId

- **Field API Name:** `KQ_PreviousOrganizationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PreviousOrganizationId

### KQ_ReadmissionCodeId

- **Field API Name:** `KQ_ReadmissionCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReadmissionCodeId

### KQ_RelatedClinicalEncounterId

- **Field API Name:** `KQ_RelatedClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedClinicalEncounterId

### KQ_ServiceAppointmentId

- **Field API Name:** `KQ_ServiceAppointmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceAppointmentId

### KQ_UnitOfMeasureId

- **Field API Name:** `KQ_UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UnitOfMeasureId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the clinical encounter record.

### PatientId

- **Field API Name:** `ssot__PatientId__c`
- **Data Type:** TEXT
- **Description:** The patient receiving the treatment.

### PreAdmissionIdentifierId

- **Field API Name:** `ssot__PreAdmissionIdentifierId__c`
- **Data Type:** TEXT
- **Description:** The identifier for the encounter pre-admission.

### PreviousFacilityId

- **Field API Name:** `ssot__PreviousFacilityId__c`
- **Data Type:** TEXT
- **Description:** The patient's healthcare facility before the admission.

### PreviousLocationId

- **Field API Name:** `ssot__PreviousLocationId__c`
- **Data Type:** TEXT
- **Description:** The patient's location before the admission.

### PreviousOrganizationId

- **Field API Name:** `ssot__PreviousOrganizationId__c`
- **Data Type:** TEXT
- **Description:** The name of the organization where the patient was previously located.

### ReadmissionCodeId

- **Field API Name:** `ssot__ReadmissionCodeId__c`
- **Data Type:** TEXT
- **Description:** The code for the readmission.

### RelatedClinicalEncounterId

- **Field API Name:** `ssot__RelatedClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Specifies an encounter that's  related to this encounter.

### ServiceAppointmentId

- **Field API Name:** `ssot__ServiceAppointmentId__c`
- **Data Type:** TEXT
- **Description:** The appointment associated with this clinical encounter.

### SpecialCourtesy

- **Field API Name:** `ssot__SpecialCourtesy__c`
- **Data Type:** TEXT
- **Description:** Specifies a class of courtesy extended to the patient.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATETIME
- **Description:** The date on which the encounter began.

### UnitOfMeasureId

- **Field API Name:** `ssot__UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** A definite magnitude of a quantity, defined and adopted by convention or by law, that's  used as a standard for measurement of the same kind of quantity. For example kilograms as a unit of measure of type 'weight'.
