---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 978122ee238ded736c64124775cb831d50b3368e331a9a3bf0fb94962a2b25d0
title: Clinical Service Request DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-clinicalservicerequestdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 392af9c40c6e25b363ccc77d3121efce815d00c1804f94f4bd18a9868e72ad02
products:
  - Data 360
---
# Clinical Service Request DMO

A request for a procedure, diagnostic, or other service to be planned, proposed, or performed for a patient.

## Object Properties

**Object API Name:** `ssot__ClinicalServiceRequest__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BodySiteId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PatientHealthConditionId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.
- **HealthcarePerformerTypeCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **HealthcareFacilityCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **DiagnosticSummaryId** has a FOREIGNKEY relationship with the [Clinical Encounter Diagnosis DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdiagnosisdmo-dmo.md) `Id` field.
- **ClinicalServiceRqstPreqCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ClinicalServiceRequestGroupId** has a FOREIGNKEY relationship with the [Clinical Service Request Identifier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestidentifierdmo-dmo.md) `Id` field.
- **ClinicalServiceRequestCategoryId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **RequesterId** has a FOREIGNKEY relationship with the [Patient Registered Device DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientregistereddevicedmo-dmo.md) `Id` field.
- **RequesterId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **RelatedCareObservationId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **ReasonCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **QuantityNumeratorUnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **PerformerId** has a FOREIGNKEY relationship with the [Patient Registered Device DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientregistereddevicedmo-dmo.md) `Id` field.
- **PerformerId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **PerformerId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **HealthcareFacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **OriginalClinicalServiceRequestId** has a FOREIGNKEY relationship with the [Clinical Service Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **DiseaseInvestigationId** has a FOREIGNKEY relationship with the [Disease Investigation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diseaseinvestigationdmo-dmo.md) `Id` field.
- **PerformerId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **RequestCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **RequesterId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **RequesterId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [BodySiteId](#bodysiteid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [ClinicalServiceRequestCategoryId](#clinicalservicerequestcategoryid)
- [ClinicalServiceRequestEndDate](#clinicalservicerequestenddate)
- [ClinicalServiceRequestGroupId](#clinicalservicerequestgroupid)
- [ClinicalServiceRequestPriority](#clinicalservicerequestpriority)
- [ClinicalServiceRequestSignedDate](#clinicalservicerequestsigneddate)
- [ClinicalServiceRequestSourceChannel](#clinicalservicerequestsourcechannel)
- [ClinicalServiceRequestStartDate](#clinicalservicerequeststartdate)
- [ClinicalServiceRequestStatus](#clinicalservicerequeststatus)
- [ClinicalServiceRequestType](#clinicalservicerequesttype)
- [ClinicalServiceRqstPreqCodeId](#clinicalservicerqstpreqcodeid)
- [ClinicalServiceRqstQtyType](#clinicalservicerqstqtytype)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiagnosticSummaryId](#diagnosticsummaryid)
- [DiseaseInvestigationId](#diseaseinvestigationid)
- [HasPrerequisites](#hasprerequisites)
- [HealthcareFacilityCodeId](#healthcarefacilitycodeid)
- [HealthcareFacilityId](#healthcarefacilityid)
- [HealthcarePerformerTypeCodeId](#healthcareperformertypecodeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAccepted](#isaccepted)
- [KQ_AccountId](#kq_accountid)
- [KQ_BodySiteId](#kq_bodysiteid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ClinicalServiceRequestCategoryId](#kq_clinicalservicerequestcategoryid)
- [KQ_ClinicalServiceRequestGroupId](#kq_clinicalservicerequestgroupid)
- [KQ_ClinicalServiceRqstPreqCodeId](#kq_clinicalservicerqstpreqcodeid)
- [KQ_DiagnosticSummaryId](#kq_diagnosticsummaryid)
- [KQ_HealthcareFacilityCodeId](#kq_healthcarefacilitycodeid)
- [KQ_HealthcareFacilityId](#kq_healthcarefacilityid)
- [KQ_HealthcarePerformerTypeCodeId](#kq_healthcareperformertypecodeid)
- [KQ_Id](#kq_id)
- [KQ_OriginalClinicalServiceRequestId](#kq_originalclinicalservicerequestid)
- [KQ_PatientHealthConditionId](#kq_patienthealthconditionid)
- [KQ_PerformerId](#kq_performerid)
- [KQ_QuantityNumeratorUnitOfMeasureId](#kq_quantitynumeratorunitofmeasureid)
- [KQ_ReasonCodeId](#kq_reasoncodeid)
- [KQ_RelatedCareObservationId](#kq_relatedcareobservationid)
- [KQ_RequesterId](#kq_requesterid)
- [Name](#name)
- [OriginalClinicalServiceRequestId](#originalclinicalservicerequestid)
- [PatientHealthConditionId](#patienthealthconditionid)
- [PatientInstructionText](#patientinstructiontext)
- [PerformerId](#performerid)
- [PerformerObject](#performerobject)
- [QuantityDenominatorNumber](#quantitydenominatornumber)
- [QuantityNumeratorNumber](#quantitynumeratornumber)
- [QuantityNumeratorUnitOfMeasureId](#quantitynumeratorunitofmeasureid)
- [ReasonCodeId](#reasoncodeid)
- [ReferralScore](#referralscore)
- [RelatedCareObservationId](#relatedcareobservationid)
- [RequestCodeId](#requestcodeid)
- [RequesterId](#requesterid)
- [RequesterObject](#requesterobject)
- [StatusReason](#statusreason)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** a person receiving or registered to receive medical treatment.

### BodySiteId

- **Field API Name:** `ssot__BodySiteId__c`
- **Data Type:** TEXT
- **Description:** Location on the body of a Patient Health Condition. Based on HL7 body-site. Examples: 263002 for 'Thoracic Nerve' and 256002 for 'Kupffer Cell'.

### CaseId

- **Field API Name:** `CaseId__c`
- **Data Type:** TEXT
- **Description:** The case associated with the clinical service request.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** An encounter is an interaction between a patient and healthcare provider(s) for the purpose of providing healthcare service(s) or assessing the health status of a patient.

### ClinicalServiceRequestCategoryId

- **Field API Name:** `ssot__ClinicalServiceRequestCategoryId__c`
- **Data Type:** TEXT
- **Description:** The category of the clinical service request. Based on HL7 servicerequest-category. Eample values: 108252007 'Laboratory procedure', 409063005 'Counselling', 409073007 'Education.

### ClinicalServiceRequestEndDate

- **Field API Name:** `ssot__ClinicalServiceRequestEndDate__c`
- **Data Type:** DATETIME
- **Description:** The end time for the service request.

### ClinicalServiceRequestGroupId

- **Field API Name:** `ssot__ClinicalServiceRequestGroupId__c`
- **Data Type:** TEXT
- **Description:** A clinical service request that serves to group others.

### ClinicalServiceRequestPriority

- **Field API Name:** `ssot__ClinicalServiceRequestPriority__c`
- **Data Type:** TEXT
- **Description:** The priority of the service request. Values: routine, urgent, ASAP.

### ClinicalServiceRequestSignedDate

- **Field API Name:** `ssot__ClinicalServiceRequestSignedDate__c`
- **Data Type:** DATETIME
- **Description:** The date the service request was signed.

### ClinicalServiceRequestSourceChannel

- **Field API Name:** `ClinicalServiceRequestSourceChannel__c`
- **Data Type:** TEXT
- **Description:** The channel through which the clinical service request originated.

### ClinicalServiceRequestStartDate

- **Field API Name:** `ssot__ClinicalServiceRequestStartDate__c`
- **Data Type:** DATETIME
- **Description:** The start time for the service request.

### ClinicalServiceRequestStatus

- **Field API Name:** `ssot__ClinicalServiceRequestStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the service request. Values: Draft, Active, On-Hold, Revoked, Completed, Entered-in-Error, Unknown.

### ClinicalServiceRequestType

- **Field API Name:** `ssot__ClinicalServiceRequestType__c`
- **Data Type:** TEXT
- **Description:** The type of the service request. Values: Proposal, Plan, Directive, Order, Original-Order, Reflex-Order, Filler-Order, Instance-Order, Option.

### ClinicalServiceRqstPreqCodeId

- **Field API Name:** `ssot__ClinicalServiceRqstPreqCodeId__c`
- **Data Type:** TEXT
- **Description:** Definition TBD, part of Code Set.

### ClinicalServiceRqstQtyType

- **Field API Name:** `ssot__ClinicalServiceRqstQtyType__c`
- **Data Type:** TEXT
- **Description:** Indicates the type of quantity related to the service request.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the clinical service request was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiagnosticSummaryId

- **Field API Name:** `ssot__DiagnosticSummaryId__c`
- **Data Type:** TEXT
- **Description:** The findings and interpretation of diagnostic tests performed on patients, groups of patients, devices, and locations, and/or specimens derived from these. Example: Laboratory (Clinical Chemistry, Haematology, Microbiology,).

### DiseaseInvestigationId

- **Field API Name:** `DiseaseInvestigationId__c`
- **Data Type:** TEXT
- **Description:** The disease investigation related to the clinical service request.

### HasPrerequisites

- **Field API Name:** `ssot__HasPrerequisites__c`
- **Data Type:** BOOLEAN
- **Description:** True if there are any prerequisites for the service request.

### HealthcareFacilityCodeId

- **Field API Name:** `ssot__HealthcareFacilityCodeId__c`
- **Data Type:** TEXT
- **Description:** Definition TBD, part of Code Set.

### HealthcareFacilityId

- **Field API Name:** `ssot__HealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** A physical facility where medical care is given or pharmaceuticals are dispensed.

### HealthcarePerformerTypeCodeId

- **Field API Name:** `ssot__HealthcarePerformerTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** Definition TBD, part of Code Set.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClinicalServiceRequest record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAccepted

- **Field API Name:** `ssot__IsAccepted__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the request must not be performed.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_BodySiteId

- **Field API Name:** `KQ_BodySiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BodySiteId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ClinicalServiceRequestCategoryId

- **Field API Name:** `KQ_ClinicalServiceRequestCategoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalServiceRequestCategoryId

### KQ_ClinicalServiceRequestGroupId

- **Field API Name:** `KQ_ClinicalServiceRequestGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalServiceRequestGroupId

### KQ_ClinicalServiceRqstPreqCodeId

- **Field API Name:** `KQ_ClinicalServiceRqstPreqCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalServiceRqstPreqCodeId

### KQ_DiagnosticSummaryId

- **Field API Name:** `KQ_DiagnosticSummaryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiagnosticSummaryId

### KQ_HealthcareFacilityCodeId

- **Field API Name:** `KQ_HealthcareFacilityCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareFacilityCodeId

### KQ_HealthcareFacilityId

- **Field API Name:** `KQ_HealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareFacilityId

### KQ_HealthcarePerformerTypeCodeId

- **Field API Name:** `KQ_HealthcarePerformerTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcarePerformerTypeCodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OriginalClinicalServiceRequestId

- **Field API Name:** `KQ_OriginalClinicalServiceRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OriginalClinicalServiceRequestId

### KQ_PatientHealthConditionId

- **Field API Name:** `KQ_PatientHealthConditionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientHealthConditionId

### KQ_PerformerId

- **Field API Name:** `KQ_PerformerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PerformerId

### KQ_QuantityNumeratorUnitOfMeasureId

- **Field API Name:** `KQ_QuantityNumeratorUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for QuantityNumeratorUnitOfMeasureId

### KQ_ReasonCodeId

- **Field API Name:** `KQ_ReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReasonCodeId

### KQ_RelatedCareObservationId

- **Field API Name:** `KQ_RelatedCareObservationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedCareObservationId

### KQ_RequesterId

- **Field API Name:** `KQ_RequesterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequesterId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Clinical Service Request.

### OriginalClinicalServiceRequestId

- **Field API Name:** `ssot__OriginalClinicalServiceRequestId__c`
- **Data Type:** TEXT
- **Description:** A record of a request for a procedure or diagnostic or other service to be planned, proposed, or performed with or on a patient. Example: 1) Request for Head CT procedure 2) Order for an implant or a CT scan or lipid panel.

### PatientHealthConditionId

- **Field API Name:** `ssot__PatientHealthConditionId__c`
- **Data Type:** TEXT
- **Description:** The justification of why the procedure was performed.

### PatientInstructionText

- **Field API Name:** `ssot__PatientInstructionText__c`
- **Data Type:** TEXT
- **Description:** Instructions for the patient.

### PerformerId

- **Field API Name:** `ssot__PerformerId__c`
- **Data Type:** TEXT
- **Description:** The record is of the person or device that performs the service request.

### PerformerObject

- **Field API Name:** `ssot__PerformerObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the performer record id.

### QuantityDenominatorNumber

- **Field API Name:** `ssot__QuantityDenominatorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The denominator value of the quantity associated with the service request.

### QuantityNumeratorNumber

- **Field API Name:** `ssot__QuantityNumeratorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The numerator value of the quantity associated with the service request.

### QuantityNumeratorUnitOfMeasureId

- **Field API Name:** `ssot__QuantityNumeratorUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** The numerator value of the quantity associated with the clinical service request.

### ReasonCodeId

- **Field API Name:** `ssot__ReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** The system-generated code that justifies the service request.

### ReferralScore

- **Field API Name:** `ReferralScore__c`
- **Data Type:** DOUBLE
- **Description:** A calculated score indicating the priority of the referral for the clinical service request.

### RelatedCareObservationId

- **Field API Name:** `ssot__RelatedCareObservationId__c`
- **Data Type:** TEXT
- **Description:** Measurements and simple assertions made about a patient, device or other subject. Example: Glucose levels in blood.

### RequestCodeId

- **Field API Name:** `ssot__RequestCodeId__c`
- **Data Type:** TEXT
- **Description:** Definition TBD, part of Code Set.

### RequesterId

- **Field API Name:** `ssot__RequesterId__c`
- **Data Type:** TEXT
- **Description:** The record is of the person or device that requested the service request.

### RequesterObject

- **Field API Name:** `ssot__RequesterObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the requester record id.

### StatusReason

- **Field API Name:** `StatusReason__c`
- **Data Type:** TEXT
- **Description:** The reason for the current status of the clinical service request.
