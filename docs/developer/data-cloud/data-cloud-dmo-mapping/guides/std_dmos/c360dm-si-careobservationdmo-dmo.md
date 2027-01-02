---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecb08910b156934feae16000dd68c9f668cb3706a20ea6bd626d37eb4e244fae
title: Care Observation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careobservationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4bfe18737fac6e976c95356e02e34d1ff9297ec35436ca9860d2c1faa2f0ec8
products:
  - Data 360
---
# Care Observation DMO

## Object Properties

**Object API Name:** `ssot__CareObservation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BodySiteId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **BaselineUnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **AdditionalCode2Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **AdditionalCode1Id** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **DerivationSourceId** has a FOREIGNKEY relationship with the [Diagnostic Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diagnosticsummarydmo-dmo.md) `Id` field.
- **ComponentSourceRecordId** has a FOREIGNKEY relationship with the [Patient Medication Statement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationstatementdmo-dmo.md) `Id` field.
- **ComponentSourceRecordId** has a FOREIGNKEY relationship with the [Patient Medical Procedure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicalproceduredmo-dmo.md) `Id` field.
- **ComponentSourceRecordId** has a FOREIGNKEY relationship with the [Patient Immunization DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientimmunizationdmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **CareObservationMethodId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **CareObservationCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ObserverId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **ObserverId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ObservedValueUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ObservedValueCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ObservedUnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ObservedSubjectId** has a FOREIGNKEY relationship with the [Patient DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientdmo-dmo.md) `Id` field.
- **ObservedSubjectAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ExpectedValueId** has a FOREIGNKEY relationship with the [Care Metric Target DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caremetrictargetdmo-dmo.md) `Id` field.
- **SourceRequestReferenceId** has a FOREIGNKEY relationship with the [Clinical Service Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestdmo-dmo.md) `Id` field.
- **PatientSpecimenId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **DerivationSourceId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **RelatedCareObservationId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.


## Fields

- [AdditionalCode1Id](#additionalcode1id)
- [AdditionalCode2Id](#additionalcode2id)
- [BaselineUnitOfMeasureId](#baselineunitofmeasureid)
- [BaselineValue](#baselinevalue)
- [BodySiteId](#bodysiteid)
- [CareObservationCategory](#careobservationcategory)
- [CareObservationCodeId](#careobservationcodeid)
- [CareObservationMethodId](#careobservationmethodid)
- [CareObservationStatus](#careobservationstatus)
- [CareObservationStatusText](#careobservationstatustext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [ComponentSourceObject](#componentsourceobject)
- [ComponentSourceRecordId](#componentsourcerecordid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DerivationSourceId](#derivationsourceid)
- [DerivationSourceObject](#derivationsourceobject)
- [DeviceId](#deviceid)
- [EffectiveDateTime](#effectivedatetime)
- [EndDateTime](#enddatetime)
- [ExpectedValueId](#expectedvalueid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IssuedDateTime](#issueddatetime)
- [KQ_AdditionalCode1Id](#kq_additionalcode1id)
- [KQ_AdditionalCode2Id](#kq_additionalcode2id)
- [KQ_BaselineUnitOfMeasureId](#kq_baselineunitofmeasureid)
- [KQ_BodySiteId](#kq_bodysiteid)
- [KQ_CareObservationCodeId](#kq_careobservationcodeid)
- [KQ_CareObservationMethodId](#kq_careobservationmethodid)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_ComponentSourceRecordId](#kq_componentsourcerecordid)
- [KQ_DerivationSourceId](#kq_derivationsourceid)
- [KQ_ExpectedValueId](#kq_expectedvalueid)
- [KQ_Id](#kq_id)
- [KQ_ObservedSubjectAccountId](#kq_observedsubjectaccountid)
- [KQ_ObservedSubjectId](#kq_observedsubjectid)
- [KQ_ObservedUnitOfMeasureId](#kq_observedunitofmeasureid)
- [KQ_ObservedValueCodeId](#kq_observedvaluecodeid)
- [KQ_ObservedValueUOMId](#kq_observedvalueuomid)
- [KQ_ObserverId](#kq_observerid)
- [KQ_PatientSpecimenId](#kq_patientspecimenid)
- [KQ_RelatedCareObservationId](#kq_relatedcareobservationid)
- [KQ_SourceRequestReferenceId](#kq_sourcerequestreferenceid)
- [LowerBaselineValue](#lowerbaselinevalue)
- [Name](#name)
- [NumericValueNumber](#numericvaluenumber)
- [ObservationEndTime](#observationendtime)
- [ObservationStartTime](#observationstarttime)
- [ObservationStatusText](#observationstatustext)
- [ObservedSubjectAccountId](#observedsubjectaccountid)
- [ObservedSubjectId](#observedsubjectid)
- [ObservedUnitOfMeasureId](#observedunitofmeasureid)
- [ObservedValueCodeId](#observedvaluecodeid)
- [ObservedValueDnmtrNumber](#observedvaluednmtrnumber)
- [ObservedValueNmrtrNumber](#observedvaluenmrtrnumber)
- [ObservedValueText](#observedvaluetext)
- [ObservedValueType](#observedvaluetype)
- [ObservedValueUOMId](#observedvalueuomid)
- [ObserverId](#observerid)
- [ObserverObject](#observerobject)
- [PatientSpecimenId](#patientspecimenid)
- [ProcessingResultText](#processingresulttext)
- [RelatedCareObservationId](#relatedcareobservationid)
- [SourceRequestReferenceId](#sourcerequestreferenceid)
- [SourceRequestReferenceObject](#sourcerequestreferenceobject)
- [SourceSystem](#sourcesystem)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemModified](#sourcesystemmodified)
- [UpperBaselineValueNumber](#upperbaselinevaluenumber)
- [ValueInterpretationType](#valueinterpretationtype)

### AdditionalCode1Id

- **Field API Name:** `ssot__AdditionalCode1Id__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the type of the observation. This field is meant to be used if the CodeId field is not sufficient.

### AdditionalCode2Id

- **Field API Name:** `ssot__AdditionalCode2Id__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the type of the observation. This field is meant to be used if the CodeId and AdditionalCode1Id fields are not sufficient.

### BaselineUnitOfMeasureId

- **Field API Name:** `ssot__BaselineUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Unit of measure of the baseline value, which is compared to the observed value.

### BaselineValue

- **Field API Name:** `ssot__BaselineValue__c`
- **Data Type:** DOUBLE
- **Description:** The baseline value of an observation represented as a string.

### BodySiteId

- **Field API Name:** `ssot__BodySiteId__c`
- **Data Type:** TEXT
- **Description:** Location on the body of a Patient Health Condition. Based on HL7 body-site. Examples: 263002 for 'Thoracic Nerve' and 256002 for 'Kupffer Cell'.

### CareObservationCategory

- **Field API Name:** `ssot__CareObservationCategory__c`
- **Data Type:** TEXT
- **Description:** Categories of Care Observation. Based on HL7 observation-category. Values: social-history, vital-signs, imaging, procedure, survey, exam, therapy, activity.

### CareObservationCodeId

- **Field API Name:** `ssot__CareObservationCodeId__c`
- **Data Type:** TEXT
- **Description:** Type of Patient Health Condition. Based on HL7 condition-code.Examples: 109006 'Anxiety', and 253005 for 'Sycosis.

### CareObservationMethodId

- **Field API Name:** `ssot__CareObservationMethodId__c`
- **Data Type:** TEXT
- **Description:** How a care observation was performed, based on HL7 observation-methods. Example: 246503004 for 'Catheter movement technique'.

### CareObservationStatus

- **Field API Name:** `ssot__CareObservationStatus__c`
- **Data Type:** TEXT
- **Description:** Status of a Care Observation. Based on HL7 observation-status. Examples include Registered, Preliminary and Final.

### CareObservationStatusText

- **Field API Name:** `ssot__CareObservationStatusText__c`
- **Data Type:** TEXT
- **Description:** Textual status of the care observation.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** An encounter is an interaction between a patient and healthcare provider(s) for the purpose of providing healthcare service(s) or assessing the health status of a patient.

### ComponentSourceObject

- **Field API Name:** `ssot__ComponentSourceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Component Source Record field.

### ComponentSourceRecordId

- **Field API Name:** `ssot__ComponentSourceRecordId__c`
- **Data Type:** TEXT
- **Description:** The medication statement, procedure, or immunization that this observation is a part of.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DerivationSourceId

- **Field API Name:** `ssot__DerivationSourceId__c`
- **Data Type:** TEXT
- **Description:** The document or observation from which the value of the observation is derive.

### DerivationSourceObject

- **Field API Name:** `ssot__DerivationSourceObject__c`
- **Data Type:** TEXT
- **Description:** The name of object for the derivation source field record id.

### DeviceId

- **Field API Name:** `ssot__DeviceId__c`
- **Data Type:** TEXT
- **Description:** A device generating the observed value.

### EffectiveDateTime

- **Field API Name:** `ssot__EffectiveDateTime__c`
- **Data Type:** DATETIME
- **Description:** Clinically relevant time/time-period for observation.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** Clinically relevant time/time-period for observation.

### ExpectedValueId

- **Field API Name:** `ssot__ExpectedValueId__c`
- **Data Type:** TEXT
- **Description:** The CodeSet ID related to the care metric target.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareObservation record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IssuedDateTime

- **Field API Name:** `ssot__IssuedDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the care observation was issued.

### KQ_AdditionalCode1Id

- **Field API Name:** `KQ_AdditionalCode1Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AdditionalCode1Id

### KQ_AdditionalCode2Id

- **Field API Name:** `KQ_AdditionalCode2Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AdditionalCode2Id

### KQ_BaselineUnitOfMeasureId

- **Field API Name:** `KQ_BaselineUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BaselineUnitOfMeasureId

### KQ_BodySiteId

- **Field API Name:** `KQ_BodySiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BodySiteId

### KQ_CareObservationCodeId

- **Field API Name:** `KQ_CareObservationCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareObservationCodeId

### KQ_CareObservationMethodId

- **Field API Name:** `KQ_CareObservationMethodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareObservationMethodId

### KQ_ClinicalEncounterId

- **Field API Name:** `KQ_ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterId

### KQ_ComponentSourceRecordId

- **Field API Name:** `KQ_ComponentSourceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ComponentSourceRecordId

### KQ_DerivationSourceId

- **Field API Name:** `KQ_DerivationSourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DerivationSourceId

### KQ_ExpectedValueId

- **Field API Name:** `KQ_ExpectedValueId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ExpectedValueId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ObservedSubjectAccountId

- **Field API Name:** `KQ_ObservedSubjectAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ObservedSubjectAccountId

### KQ_ObservedSubjectId

- **Field API Name:** `KQ_ObservedSubjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ObservedSubjectId

### KQ_ObservedUnitOfMeasureId

- **Field API Name:** `KQ_ObservedUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ObservedUnitOfMeasureId

### KQ_ObservedValueCodeId

- **Field API Name:** `KQ_ObservedValueCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ObservedValueCodeId

### KQ_ObservedValueUOMId

- **Field API Name:** `KQ_ObservedValueUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ObservedValueUOMId

### KQ_ObserverId

- **Field API Name:** `KQ_ObserverId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ObserverId

### KQ_PatientSpecimenId

- **Field API Name:** `KQ_PatientSpecimenId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientSpecimenId

### KQ_RelatedCareObservationId

- **Field API Name:** `KQ_RelatedCareObservationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedCareObservationId

### KQ_SourceRequestReferenceId

- **Field API Name:** `KQ_SourceRequestReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceRequestReferenceId

### LowerBaselineValue

- **Field API Name:** `ssot__LowerBaselineValue__c`
- **Data Type:** DOUBLE
- **Description:** The baseline value of an observation represented as a string.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Care Observation.

### NumericValueNumber

- **Field API Name:** `ssot__NumericValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The numeric value of the care observation (6 decimal places).

### ObservationEndTime

- **Field API Name:** `ssot__ObservationEndTime__c`
- **Data Type:** DATETIME
- **Description:** End of the time period when the observation was performed.

### ObservationStartTime

- **Field API Name:** `ssot__ObservationStartTime__c`
- **Data Type:** DATETIME
- **Description:** Beginning of the time period when the observation was performed.

### ObservationStatusText

- **Field API Name:** `ssot__ObservationStatusText__c`
- **Data Type:** TEXT
- **Description:** Speicifies the status of the observation. Example-Amended,Final, Preliminary, Registered.

### ObservedSubjectAccountId

- **Field API Name:** `ssot__ObservedSubjectAccountId__c`
- **Data Type:** TEXT
- **Description:** The account ID of the subject being observed. For example, the ID of the patient being observed.

### ObservedSubjectId

- **Field API Name:** `ssot__ObservedSubjectId__c`
- **Data Type:** TEXT
- **Description:** The account ID of the subject being observed. For example, the ID of the patient being observed.

### ObservedUnitOfMeasureId

- **Field API Name:** `ssot__ObservedUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Unit of measure of the observed value.

### ObservedValueCodeId

- **Field API Name:** `ssot__ObservedValueCodeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the observed value.

### ObservedValueDnmtrNumber

- **Field API Name:** `ssot__ObservedValueDnmtrNumber__c`
- **Data Type:** DOUBLE
- **Description:** The denominator of the observed value.

### ObservedValueNmrtrNumber

- **Field API Name:** `ssot__ObservedValueNmrtrNumber__c`
- **Data Type:** DOUBLE
- **Description:** The numerator of the observed value.

### ObservedValueText

- **Field API Name:** `ssot__ObservedValueText__c`
- **Data Type:** TEXT
- **Description:** Description of an observed diagnostic value.

### ObservedValueType

- **Field API Name:** `ssot__ObservedValueType__c`
- **Data Type:** TEXT
- **Description:** The type of observed values recorded in ObservedValueNumerator and ObservedValueDenominator.

### ObservedValueUOMId

- **Field API Name:** `ssot__ObservedValueUOMId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the observed value. This is a duplicate field introduced in API version 51.0 that stores the same information as UnitOfMeasureId. Use only one of these fields to store this information.

### ObserverId

- **Field API Name:** `ssot__ObserverId__c`
- **Data Type:** TEXT
- **Description:** The person who made the observation.

### ObserverObject

- **Field API Name:** `ssot__ObserverObject__c`
- **Data Type:** TEXT
- **Description:** The name of the object for the Observer field record.

### PatientSpecimenId

- **Field API Name:** `ssot__PatientSpecimenId__c`
- **Data Type:** TEXT
- **Description:** A sample to be used for analysis, taken either from a biological entity (living or dead), or from a physical object or the environment. Example:  Pooled serum sample from 30 individuals or a urine sample collected for examination.

### ProcessingResultText

- **Field API Name:** `ssot__ProcessingResultText__c`
- **Data Type:** TEXT
- **Description:** The processing result of this observation record. Applicable only if IsMonitoredRemotely is set to True. Possible values are: DATA_TYPE_MISMATCH, MEETS_TARGET, NO_VALUE_WITH_UNIT etc.

### RelatedCareObservationId

- **Field API Name:** `ssot__RelatedCareObservationId__c`
- **Data Type:** TEXT
- **Description:** Measurements and simple assertions made about a patient, device or other subject. Example: Glucose levels in blood.

### SourceRequestReferenceId

- **Field API Name:** `ssot__SourceRequestReferenceId__c`
- **Data Type:** TEXT
- **Description:** The medication request or service request that the observation is based on.

### SourceRequestReferenceObject

- **Field API Name:** `ssot__SourceRequestReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Represent the object name of the Source Request Reference Id.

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

### UpperBaselineValueNumber

- **Field API Name:** `ssot__UpperBaselineValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The upper limit of the baseline value range for the observation.

### ValueInterpretationType

- **Field API Name:** `ssot__ValueInterpretationType__c`
- **Data Type:** TEXT
- **Description:** The interpretation of values observed.
