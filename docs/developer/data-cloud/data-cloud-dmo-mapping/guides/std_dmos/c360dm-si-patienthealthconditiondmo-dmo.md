---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cffc252c2ff96ec2a8af1e55c1c230c880a734af8a7c4a21cfeb8d3c281d173
title: Patient Health Condition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-patienthealthconditiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 069beb5323761a1a1f2cc3cac56573d0af97926498eaa8598e0b86c970ac3b49
products:
  - Data 360
---
# Patient Health Condition DMO

## Object Properties

**Object API Name:** `ssot__PatientHealthCondition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **HealthConditionDefinitionId** has a FOREIGNKEY relationship with the [Health Condition Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthconditiondefinitiondmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **AssertionSourceId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **HealthConditionCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **BodySiteId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **AssertionSourceId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **RecordCreatorReferenceId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **RecordCreatorReferenceId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PatientId** has a FOREIGNKEY relationship with the [Patient DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientdmo-dmo.md) `Id` field.
- **HealthConditionStageId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [AbatementEndDateTime](#abatementenddatetime)
- [AbatementStartDateTime](#abatementstartdatetime)
- [AccountId](#accountid)
- [AssertionSourceId](#assertionsourceid)
- [AssertionSourceObject](#assertionsourceobject)
- [BodySiteId](#bodysiteid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HealthConditionCategoryCode](#healthconditioncategorycode)
- [HealthConditionCodeId](#healthconditioncodeid)
- [HealthConditionDefinitionId](#healthconditiondefinitionid)
- [HealthConditionDefName](#healthconditiondefname)
- [HealthConditionDiagnosticStatus](#healthconditiondiagnosticstatus)
- [HealthConditionSeverity](#healthconditionseverity)
- [HealthConditionStageId](#healthconditionstageid)
- [HealthConditionStatus](#healthconditionstatus)
- [HealthConditionType](#healthconditiontype)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_AssertionSourceId](#kq_assertionsourceid)
- [KQ_BodySiteId](#kq_bodysiteid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_HealthConditionCodeId](#kq_healthconditioncodeid)
- [KQ_HealthConditionDefinitionId](#kq_healthconditiondefinitionid)
- [KQ_HealthConditionStageId](#kq_healthconditionstageid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_PatientId](#kq_patientid)
- [KQ_RecordCreatorReferenceId](#kq_recordcreatorreferenceid)
- [Name](#name)
- [OnsetEndDateTime](#onsetenddatetime)
- [OnsetStartDateTime](#onsetstartdatetime)
- [OriginalRecordCreationDateTime](#originalrecordcreationdatetime)
- [PatientId](#patientid)
- [RecordCreatorObject](#recordcreatorobject)
- [RecordCreatorReferenceId](#recordcreatorreferenceid)
- [ReportedDateTime](#reporteddatetime)

### AbatementEndDateTime

- **Field API Name:** `ssot__AbatementEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** When in resolution/remission.

### AbatementStartDateTime

- **Field API Name:** `ssot__AbatementStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** When in resolution/remission.

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** a person receiving or registered to receive medical treatment.

### AssertionSourceId

- **Field API Name:** `ssot__AssertionSourceId__c`
- **Data Type:** TEXT
- **Description:** who is making the procedure statement.

### AssertionSourceObject

- **Field API Name:** `ssot__AssertionSourceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Assertion Source field record.

### BodySiteId

- **Field API Name:** `ssot__BodySiteId__c`
- **Data Type:** TEXT
- **Description:** Location on the body of a Patient Health Condition. Based on HL7 body-site. Examples: 263002 for 'Thoracic Nerve' and 256002 for 'Kupffer Cell'.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The case associated with the health condition of the disease outbreak.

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

### HealthConditionCategoryCode

- **Field API Name:** `ssot__HealthConditionCategoryCode__c`
- **Data Type:** TEXT
- **Description:** Encounter diagnosis. Based on HL7 condition-category. Examples: problem-list-item, encounter-diagnosis.

### HealthConditionCodeId

- **Field API Name:** `ssot__HealthConditionCodeId__c`
- **Data Type:** TEXT
- **Description:** Type of Patient Health Condition. Based on HL7 condition-code.Examples: 109006 'Anxiety', and 253005 for 'Sycosis.

### HealthConditionDefinitionId

- **Field API Name:** `ssot__HealthConditionDefinitionId__c`
- **Data Type:** TEXT
- **Description:** References the Health Condition Definition in the PGI library that was used to instantiate the HealthCondition record in a care plan.

### HealthConditionDefName

- **Field API Name:** `ssot__HealthConditionDefName__c`
- **Data Type:** TEXT
- **Description:** The name of the health condition definition, using which this condition was instantiate.

### HealthConditionDiagnosticStatus

- **Field API Name:** `ssot__HealthConditionDiagnosticStatus__c`
- **Data Type:** TEXT
- **Description:** State of the patient's diagnosis. Based on HL7 condition-ver-status. Examples: unconfirmed, provisional, differential, confirmed, refuted, entered-in-error.

### HealthConditionSeverity

- **Field API Name:** `ssot__HealthConditionSeverity__c`
- **Data Type:** TEXT
- **Description:** Severity of the patient's health condition. Based on HL7 condition-severity. Examples: 24484000 'Severe', 6736007 for 'Moderate.

### HealthConditionStageId

- **Field API Name:** `ssot__HealthConditionStageId__c`
- **Data Type:** TEXT
- **Description:** Stages of Patient Health Condition. Based on HL7 condition-stage. Example: 30893008 'Metastasis stage M0'.

### HealthConditionStatus

- **Field API Name:** `ssot__HealthConditionStatus__c`
- **Data Type:** TEXT
- **Description:** State of the patient's health condition. Based on HL7 condition-clinical. Examples: active, recurrence, relapse, inactive, remission, resolved.

### HealthConditionType

- **Field API Name:** `ssot__HealthConditionType__c`
- **Data Type:** TEXT
- **Description:** Reference to what known conditions a patient have. For example, . For example, diabetes, arthritis, cancer.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PatientHealthCondition record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `IndividualId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### KQ_BodySiteId

- **Field API Name:** `KQ_BodySiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BodySiteId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ClinicalEncounterId

- **Field API Name:** `KQ_ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterId

### KQ_HealthConditionCodeId

- **Field API Name:** `KQ_HealthConditionCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthConditionCodeId

### KQ_HealthConditionDefinitionId

- **Field API Name:** `KQ_HealthConditionDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthConditionDefinitionId

### KQ_HealthConditionStageId

- **Field API Name:** `KQ_HealthConditionStageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthConditionStageId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_PatientId

- **Field API Name:** `KQ_PatientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientId

### KQ_RecordCreatorReferenceId

- **Field API Name:** `KQ_RecordCreatorReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecordCreatorReferenceId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a patient health condition.

### OnsetEndDateTime

- **Field API Name:** `ssot__OnsetEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** Estimated/Actual date when the condition was first observed.

### OnsetStartDateTime

- **Field API Name:** `ssot__OnsetStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Estimated/Actual date when the condition was first observed.

### OriginalRecordCreationDateTime

- **Field API Name:** `ssot__OriginalRecordCreationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the record of the condition was created.

### PatientId

- **Field API Name:** `ssot__PatientId__c`
- **Data Type:** TEXT
- **Description:** A person receiving or registered to receive medical treatment.

### RecordCreatorObject

- **Field API Name:** `ssot__RecordCreatorObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the record creator field record.

### RecordCreatorReferenceId

- **Field API Name:** `ssot__RecordCreatorReferenceId__c`
- **Data Type:** TEXT
- **Description:** The Account who created the record of the condition.

### ReportedDateTime

- **Field API Name:** `ssot__ReportedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date the health condition was reported.
