---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06b652deea867ddecfa11f285f0275d680539a7d019f1028b805d3bd6c9d6c0c
title: Health Risk Eval Detail DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthriskevaldetaildmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthriskevaldetaildmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f02449d530a19c16701fcf3e5f96dbe0995b489a99c53a6eae45e97a340511eb
products:
  - Data 360
---
# Health Risk Eval Detail DMO

Represents a detail record associated with a health risk evaluation.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `HealthRiskEvalDetail_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **HealthRiskEvaluationId** has a FOREIGNKEY relationship with the [Health Risk Evaluation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthriskevaluationdmo-dmo.md) `Id` field.
- **CareObservationDetailRecordId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **DiagnosticSumDetailRecordId** has a FOREIGNKEY relationship with the [Diagnostic Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diagnosticsummarydmo-dmo.md) `Id` field.
- **PatientHealthCondDetailRecordId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.


## Fields

- [CareObservationDetailRecordId](#careobservationdetailrecordid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DetailType](#detailtype)
- [DiagnosticSumDetailRecordId](#diagnosticsumdetailrecordid)
- [HealthRiskEvaluationId](#healthriskevaluationid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareObservationDetailRecordId](#kq_careobservationdetailrecordid)
- [KQ_DiagnosticSumDetailRecordId](#kq_diagnosticsumdetailrecordid)
- [KQ_HealthRiskEvaluationId](#kq_healthriskevaluationid)
- [KQ_Id](#kq_id)
- [KQ_PatientHealthCondDetailRecordId](#kq_patienthealthconddetailrecordid)
- [PatientHealthCondDetailRecordId](#patienthealthconddetailrecordid)

### CareObservationDetailRecordId

- **Field API Name:** `CareObservationDetailRecordId__c`
- **Data Type:** TEXT
- **Description:** The reference record related to the health risk evaluation record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DetailType

- **Field API Name:** `DetailType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of detail added to the health risk evaluation. Possible values are: Basis, ReasonReference. The default value is ReasonReference.

### DiagnosticSumDetailRecordId

- **Field API Name:** `DiagnosticSumDetailRecordId__c`
- **Data Type:** TEXT
- **Description:** The reference record related to the health risk evaluation record.

### HealthRiskEvaluationId

- **Field API Name:** `HealthRiskEvaluationId__c`
- **Data Type:** TEXT
- **Description:** The health risk evaluation associated with the risk evaluation detail.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareObservationDetailRecordId

- **Field API Name:** `KQ_CareObservationDetailRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareObservationDetailRecordId

### KQ_DiagnosticSumDetailRecordId

- **Field API Name:** `KQ_DiagnosticSumDetailRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiagnosticSumDetailRecordId

### KQ_HealthRiskEvaluationId

- **Field API Name:** `KQ_HealthRiskEvaluationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthRiskEvaluationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PatientHealthCondDetailRecordId

- **Field API Name:** `KQ_PatientHealthCondDetailRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientHealthCondDetailRecordId

### PatientHealthCondDetailRecordId

- **Field API Name:** `PatientHealthCondDetailRecordId__c`
- **Data Type:** TEXT
- **Description:** The reference record related to the health risk evaluation record.
