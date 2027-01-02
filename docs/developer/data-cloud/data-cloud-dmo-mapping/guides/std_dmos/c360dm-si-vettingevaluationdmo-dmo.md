---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36d8e45496619400adb5e0259ead88ce9ce8c2d494f0e96e045670449338afd5
title: Vetting Evaluation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-vettingevaluationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vettingevaluationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c43be42319de0355b6a2c8602b6473990a9e8cb25ca6576ab41ab2b9294ca05a
products:
  - Data 360
---
# Vetting Evaluation DMO

## Object Properties

**Object API Name:** `ssot__VettingEvaluation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ApplicationId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Position DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-positiondmo-dmo.md) `Id` field.
- **ReferenceRecordId** has a FOREIGNKEY relationship with the [Job Position DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositiondmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Employee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employeedmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [ApplicationId](#applicationid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ApplicationId](#kq_applicationid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceRecordId](#kq_referencerecordid)
- [KQ_SubjectId](#kq_subjectid)
- [Name](#name)
- [ReferenceRecordId](#referencerecordid)
- [SubjectId](#subjectid)
- [VettingEvaluationOutcome](#vettingevaluationoutcome)
- [VettingEvaluationStatus](#vettingevaluationstatus)

### ApplicationId

- **Field API Name:** `ssot__ApplicationId__c`
- **Data Type:** TEXT
- **Description:** The application form associated with the vetting evaluation.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveEndDate

- **Field API Name:** `ssot__EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the vetting evaluation is no longer effective.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the vetting evaluation is effective.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this VettingEvaluation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ApplicationId

- **Field API Name:** `KQ_ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReferenceRecordId

- **Field API Name:** `KQ_ReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceRecordId

### KQ_SubjectId

- **Field API Name:** `KQ_SubjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubjectId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the vetting evaluation.

### ReferenceRecordId

- **Field API Name:** `ssot__ReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** The reference record associated with the vetting evaluation.

### SubjectId

- **Field API Name:** `ssot__SubjectId__c`
- **Data Type:** TEXT
- **Description:** Subject of the vetting evaluation.

### VettingEvaluationOutcome

- **Field API Name:** `ssot__VettingEvaluationOutcome__c`
- **Data Type:** TEXT
- **Description:** The outcome of the vetting evaluation. For example, Success, Failure.

### VettingEvaluationStatus

- **Field API Name:** `ssot__VettingEvaluationStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the vetting evaluation. For example, In progress, completed.
