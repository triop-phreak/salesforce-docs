---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df5829d9dabeb8a495ba0b624ac525a5793990913e08e4f51feb578c7c339077
title: Patient Medical Procedure DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-patientmedicalproceduredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicalproceduredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7ec77ee7cf13bb755c6670c6a13cf552da02ac32e0c51659598c968b7a92b33
products:
  - Data 360
---
# Patient Medical Procedure DMO

## Object Properties

**Object API Name:** `ssot__PatientMedicalProcedure__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PatientMedicalProcedureCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **PatientMedProcdStatusReasonCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **PatientId** has a FOREIGNKEY relationship with the [Patient DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientdmo-dmo.md) `Id` field.
- **HealthcareProcedureId** has a FOREIGNKEY relationship with the [Healthcare Procedure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproceduredmo-dmo.md) `Id` field.
- **EstimatedUpperLengthUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **EstimatedUpperDurationUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **EstimatedLowerLengthUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **EstimatedLowerDurationUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ReasonReferenceId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.
- **ReasonReferenceId** has a FOREIGNKEY relationship with the [Diagnostic Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diagnosticsummarydmo-dmo.md) `Id` field.
- **ReasonReferenceId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **ProcedureAgeUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **PerformedAtAgeUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **PerformedAgeRangeUOMd** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **PatientMedicalProcedureTypeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **RecordCreatedById** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **EstimatedDurationUnitId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **DiagnosticSummaryId** has a FOREIGNKEY relationship with the [Diagnostic Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diagnosticsummarydmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **AssertionSourceId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **AssertionSourceId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **HealthcareFacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **ReasonReferenceId** has a FOREIGNKEY relationship with the [Patient Medical Procedure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicalproceduredmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AssertionSourceId](#assertionsourceid)
- [AssertionSourceObjectName](#assertionsourceobjectname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiagnosticSummaryId](#diagnosticsummaryid)
- [DurationTimeStringText](#durationtimestringtext)
- [EstimatedDurationUnitId](#estimateddurationunitid)
- [EstimatedLowerDurationNumber](#estimatedlowerdurationnumber)
- [EstimatedLowerDurationUnitId](#estimatedlowerdurationunitid)
- [EstimatedLowerLengthNumber](#estimatedlowerlengthnumber)
- [EstimatedLowerLengthUnitId](#estimatedlowerlengthunitid)
- [EstimatedUpperDurationNumber](#estimatedupperdurationnumber)
- [EstimatedUpperDurationUnitId](#estimatedupperdurationunitid)
- [EstimatedUpperLengthNumber](#estimatedupperlengthnumber)
- [EstimatedUpperLengthUnitId](#estimatedupperlengthunitid)
- [HealthcareFacilityId](#healthcarefacilityid)
- [HealthcareProcedureId](#healthcareprocedureid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_AssertionSourceId](#kq_assertionsourceid)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_DiagnosticSummaryId](#kq_diagnosticsummaryid)
- [KQ_EstimatedDurationUnitId](#kq_estimateddurationunitid)
- [KQ_EstimatedLowerDurationUnitId](#kq_estimatedlowerdurationunitid)
- [KQ_EstimatedLowerLengthUnitId](#kq_estimatedlowerlengthunitid)
- [KQ_EstimatedUpperDurationUnitId](#kq_estimatedupperdurationunitid)
- [KQ_EstimatedUpperLengthUnitId](#kq_estimatedupperlengthunitid)
- [KQ_HealthcareFacilityId](#kq_healthcarefacilityid)
- [KQ_HealthcareProcedureId](#kq_healthcareprocedureid)
- [KQ_Id](#kq_id)
- [KQ_PatientId](#kq_patientid)
- [KQ_PatientMedicalProcedureCodeId](#kq_patientmedicalprocedurecodeid)
- [KQ_PatientMedicalProcedureTypeId](#kq_patientmedicalproceduretypeid)
- [KQ_PatientMedProcdStatusReasonCodeId](#kq_patientmedprocdstatusreasoncodeid)
- [KQ_PerformedAgeRangeUOMd](#kq_performedagerangeuomd)
- [KQ_PerformedAtAgeUOMId](#kq_performedatageuomid)
- [KQ_ProcedureAgeUOMId](#kq_procedureageuomid)
- [KQ_ReasonReferenceId](#kq_reasonreferenceid)
- [KQ_RecordCreatedById](#kq_recordcreatedbyid)
- [Name](#name)
- [PatientId](#patientid)
- [PatientMedicalProcedureCodeId](#patientmedicalprocedurecodeid)
- [PatientMedicalProcedureEndDate](#patientmedicalprocedureenddate)
- [PatientMedicalProcedureOutcomeCode](#patientmedicalprocedureoutcomecode)
- [PatientMedicalProcedureReasonCode](#patientmedicalprocedurereasoncode)
- [PatientMedicalProcedureStartDate](#patientmedicalprocedurestartdate)
- [PatientMedicalProcedureStatus](#patientmedicalprocedurestatus)
- [PatientMedicalProcedureTypeId](#patientmedicalproceduretypeid)
- [PatientMedProcdStatusReasonCodeId](#patientmedprocdstatusreasoncodeid)
- [PerformedAgeRangeUOMd](#performedagerangeuomd)
- [PerformedAtAgeLowerLimitNumber](#performedatagelowerlimitnumber)
- [PerformedAtAgeNumber](#performedatagenumber)
- [PerformedAtAgeUOMId](#performedatageuomid)
- [PerformedAtAgeUpperLimitNumber](#performedatageupperlimitnumber)
- [ProcedureAgeNumber](#procedureagenumber)
- [ProcedureAgeUOMId](#procedureageuomid)
- [ReasonReferenceId](#reasonreferenceid)
- [ReasonReferenceObjectName](#reasonreferenceobjectname)
- [RecordCreatedById](#recordcreatedbyid)
- [RecordCreatedByObjectName](#recordcreatedbyobjectname)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** a person receiving or registered to receive medical treatment.

### AssertionSourceId

- **Field API Name:** `ssot__AssertionSourceId__c`
- **Data Type:** TEXT
- **Description:** The Individual who is making the procedure statement.

### AssertionSourceObjectName

- **Field API Name:** `ssot__AssertionSourceObjectName__c`
- **Data Type:** TEXT
- **Description:** The name of the object of the assertion source record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** An encounter is an interaction between a patient and healthcare provider(s) for the purpose of providing healthcare service(s) or assessing the health status of a patient.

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

### DurationTimeStringText

- **Field API Name:** `ssot__DurationTimeStringText__c`
- **Data Type:** TEXT
- **Description:** Estimated or actual date, date-time, period, or age when the procedure was performed. Allows a period to support complex procedures that span more than one date, and also allows for the length of the procedure to be captured.

### EstimatedDurationUnitId

- **Field API Name:** `ssot__EstimatedDurationUnitId__c`
- **Data Type:** TEXT
- **Description:** The Unit of Time used in measurements of the medical procedure. Examples include minutes, hours, days.

### EstimatedLowerDurationNumber

- **Field API Name:** `ssot__EstimatedLowerDurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** Estimated or actual date, date-time, period, or age when the procedure was performed. Allows a period to support complex procedures that span more than one date, and also allows for the length of the procedure to be captured.

### EstimatedLowerDurationUnitId

- **Field API Name:** `ssot__EstimatedLowerDurationUnitId__c`
- **Data Type:** TEXT
- **Description:** The Unit of Time used in measurements of the medical procedure. Examples include minutes, hours, days.

### EstimatedLowerLengthNumber

- **Field API Name:** `ssot__EstimatedLowerLengthNumber__c`
- **Data Type:** DOUBLE
- **Description:** Estimated or actual date, date-time, period, or age when the procedure was performed. Allows a period to support complex procedures that span more than one date, and also allows for the length of the procedure to be captured.

### EstimatedLowerLengthUnitId

- **Field API Name:** `ssot__EstimatedLowerLengthUnitId__c`
- **Data Type:** TEXT
- **Description:** The Unit of Time used in measurements of the medical procedure. Examples include minutes, hours, days.

### EstimatedUpperDurationNumber

- **Field API Name:** `ssot__EstimatedUpperDurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** Estimated or actual date, date-time, period, or age when the procedure was performed. Allows a period to support complex procedures that span more than one date, and also allows for the length of the procedure to be captured.

### EstimatedUpperDurationUnitId

- **Field API Name:** `ssot__EstimatedUpperDurationUnitId__c`
- **Data Type:** TEXT
- **Description:** The Unit of Time used in measurements of the medical procedure. Examples include minutes, hours, days.

### EstimatedUpperLengthNumber

- **Field API Name:** `ssot__EstimatedUpperLengthNumber__c`
- **Data Type:** DOUBLE
- **Description:** Estimated or actual date, date-time, period, or age when the procedure was performed. Allows a period to support complex procedures that span more than one date, and also allows for the length of the procedure to be captured.

### EstimatedUpperLengthUnitId

- **Field API Name:** `ssot__EstimatedUpperLengthUnitId__c`
- **Data Type:** TEXT
- **Description:** The Unit of Time used in measurements of the medical procedure. Examples include minutes, hours, days.

### HealthcareFacilityId

- **Field API Name:** `ssot__HealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** A physical facility where medical care is given or pharmaceuticals are dispensed.

### HealthcareProcedureId

- **Field API Name:** `ssot__HealthcareProcedureId__c`
- **Data Type:** TEXT
- **Description:** A medical procedure is a course of action intended to achieve a result in the delivery of healthcare. Other common kinds of procedures are therapeutic (, intended to treat, cure, or restore function or structure), such as surgical and physical rehab.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PatientMedicalProcedure record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_AssertionSourceId

- **Field API Name:** `KQ_AssertionSourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssertionSourceId

### KQ_ClinicalEncounterId

- **Field API Name:** `KQ_ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterId

### KQ_DiagnosticSummaryId

- **Field API Name:** `KQ_DiagnosticSummaryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiagnosticSummaryId

### KQ_EstimatedDurationUnitId

- **Field API Name:** `KQ_EstimatedDurationUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EstimatedDurationUnitId

### KQ_EstimatedLowerDurationUnitId

- **Field API Name:** `KQ_EstimatedLowerDurationUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EstimatedLowerDurationUnitId

### KQ_EstimatedLowerLengthUnitId

- **Field API Name:** `KQ_EstimatedLowerLengthUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EstimatedLowerLengthUnitId

### KQ_EstimatedUpperDurationUnitId

- **Field API Name:** `KQ_EstimatedUpperDurationUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EstimatedUpperDurationUnitId

### KQ_EstimatedUpperLengthUnitId

- **Field API Name:** `KQ_EstimatedUpperLengthUnitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EstimatedUpperLengthUnitId

### KQ_HealthcareFacilityId

- **Field API Name:** `KQ_HealthcareFacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareFacilityId

### KQ_HealthcareProcedureId

- **Field API Name:** `KQ_HealthcareProcedureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthcareProcedureId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PatientId

- **Field API Name:** `KQ_PatientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientId

### KQ_PatientMedicalProcedureCodeId

- **Field API Name:** `KQ_PatientMedicalProcedureCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientMedicalProcedureCodeId

### KQ_PatientMedicalProcedureTypeId

- **Field API Name:** `KQ_PatientMedicalProcedureTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientMedicalProcedureTypeId

### KQ_PatientMedProcdStatusReasonCodeId

- **Field API Name:** `KQ_PatientMedProcdStatusReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientMedProcdStatusReasonCodeId

### KQ_PerformedAgeRangeUOMd

- **Field API Name:** `KQ_PerformedAgeRangeUOMd__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PerformedAgeRangeUOMd

### KQ_PerformedAtAgeUOMId

- **Field API Name:** `KQ_PerformedAtAgeUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PerformedAtAgeUOMId

### KQ_ProcedureAgeUOMId

- **Field API Name:** `KQ_ProcedureAgeUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProcedureAgeUOMId

### KQ_ReasonReferenceId

- **Field API Name:** `KQ_ReasonReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReasonReferenceId

### KQ_RecordCreatedById

- **Field API Name:** `KQ_RecordCreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecordCreatedById

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. The primary name or label for this PatientMedicalProcedure record. Maximum size is 255 characters.

### PatientId

- **Field API Name:** `ssot__PatientId__c`
- **Data Type:** TEXT
- **Description:** A person receiving or registered to receive medical treatment.

### PatientMedicalProcedureCodeId

- **Field API Name:** `ssot__PatientMedicalProcedureCodeId__c`
- **Data Type:** TEXT
- **Description:** The specific procedure that's  performed. Based on HL7 procedure-code. Examples: 245002 for 'Division of nerve ganglion', 334003 for 'Panorex examination of mandible.

### PatientMedicalProcedureEndDate

- **Field API Name:** `ssot__PatientMedicalProcedureEndDate__c`
- **Data Type:** DATETIME
- **Description:** Estimated or actual date, date-time, period, or age when the procedure was performed. Allows a period to support complex procedures that span more than one date, and also allows for the length of the procedure to be captured.

### PatientMedicalProcedureOutcomeCode

- **Field API Name:** `ssot__PatientMedicalProcedureOutcomeCode__c`
- **Data Type:** TEXT
- **Description:** The outcome of the procedure: did it resolve the reasons for the procedure being performed?. Based on HL7 procedure-outcome. Values: Successful, Unsuccessful, Partially Successful.

### PatientMedicalProcedureReasonCode

- **Field API Name:** `ssot__PatientMedicalProcedureReasonCode__c`
- **Data Type:** TEXT
- **Description:** The justification of why the procedure was performed. Based on HL7 procedure-reason. Examples: 12003  for 'Choroidal hemorrhage', 140004 for 'Chronic pharyngitis'.

### PatientMedicalProcedureStartDate

- **Field API Name:** `ssot__PatientMedicalProcedureStartDate__c`
- **Data Type:** DATETIME
- **Description:** Estimated or actual date, date-time, period, or age when the procedure was performed. Allows a period to support complex procedures that span more than one date, and also allows for the length of the procedure to be captured.

### PatientMedicalProcedureStatus

- **Field API Name:** `ssot__PatientMedicalProcedureStatus__c`
- **Data Type:** TEXT
- **Description:** The state of the medical procedure. Generally, this is the in-progress or completed state. Based on HL7.event-status. Example values: preparation, in-progress, not-done, on-hold, stopped.

### PatientMedicalProcedureTypeId

- **Field API Name:** `ssot__PatientMedicalProcedureTypeId__c`
- **Data Type:** TEXT
- **Description:** classifies the procedure for searching, sorting and display purposes. Based on HL7.

### PatientMedProcdStatusReasonCodeId

- **Field API Name:** `ssot__PatientMedProcdStatusReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** The findings and interpretation of diagnostic tests performed on patients, groups of patients, devices, and locations, and/or specimens derived from these. Example: Laboratory (Clinical Chemistry, Haematology, Microbiology,).

### PerformedAgeRangeUOMd

- **Field API Name:** `ssot__PerformedAgeRangeUOMd__c`
- **Data Type:** TEXT
- **Description:** Estimated or actual date, date-time, period, or age when the procedure was performed. Allows a period to support complex procedures that span more than one date, and also allows for the length of the procedure to be captured.

### PerformedAtAgeLowerLimitNumber

- **Field API Name:** `ssot__PerformedAtAgeLowerLimitNumber__c`
- **Data Type:** DOUBLE
- **Description:** The lower range of ages recommended for the procedure.

### PerformedAtAgeNumber

- **Field API Name:** `ssot__PerformedAtAgeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The patient's age when the procedure was performed.

### PerformedAtAgeUOMId

- **Field API Name:** `ssot__PerformedAtAgeUOMId__c`
- **Data Type:** TEXT
- **Description:** Estimated or actual date, date-time, period, or age when the procedure was performed. Allows a period to support complex procedures that span more than one date, and also allows for the length of the procedure to be captured.

### PerformedAtAgeUpperLimitNumber

- **Field API Name:** `ssot__PerformedAtAgeUpperLimitNumber__c`
- **Data Type:** DOUBLE
- **Description:** The upper range of ages recommended for the procedure.

### ProcedureAgeNumber

- **Field API Name:** `ssot__ProcedureAgeNumber__c`
- **Data Type:** DOUBLE
- **Description:** Estimated or actual date, date-time, period, or age when the procedure was performed. Allows a period to support complex procedures that span more than one date, and also allows for the length of the procedure to be captured.

### ProcedureAgeUOMId

- **Field API Name:** `ssot__ProcedureAgeUOMId__c`
- **Data Type:** TEXT
- **Description:** Estimated or actual date, date-time, period, or age when the procedure was performed. Allows a period to support complex procedures that span more than one date, and also allows for the length of the procedure to be captured.

### ReasonReferenceId

- **Field API Name:** `ssot__ReasonReferenceId__c`
- **Data Type:** TEXT
- **Description:** The justification of why the procedure was performed.

### ReasonReferenceObjectName

- **Field API Name:** `ssot__ReasonReferenceObjectName__c`
- **Data Type:** TEXT
- **Description:** The justification of why the procedure was performed.

### RecordCreatedById

- **Field API Name:** `ssot__RecordCreatedById__c`
- **Data Type:** TEXT
- **Description:** The person/individual who originally created the record.

### RecordCreatedByObjectName

- **Field API Name:** `ssot__RecordCreatedByObjectName__c`
- **Data Type:** TEXT
- **Description:** The person/individual who originally created the record.
