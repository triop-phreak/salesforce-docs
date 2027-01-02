---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcdba6e065b573ca158551fc718214766282109d16d1f20d3f6049b90c288688
title: Care Request Diagnosis DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-carerequestdiagnosisdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestdiagnosisdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f668c0518cb845e364dd01b0b1b9c491c18757b556d333bb9023d16834562e7
products:
  - Data 360
---
# Care Request Diagnosis DMO

## Object Properties

**Object API Name:** `ssot__CareRequestDiagnosis__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DiagnosisCodeSetId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **DiagnosisCodeId** has a FOREIGNKEY relationship with the [Healthcare Diagnosis DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarediagnosisdmo-dmo.md) `Id` field.
- **CareRequestId** has a FOREIGNKEY relationship with the [Care Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestdmo-dmo.md) `Id` field.
- **CareRequestCaseID** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ModifiedDiagnosisCodesetId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **ModifiedDiagnosisCodesetId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ModifiedDiagnosisCodeId** has a FOREIGNKEY relationship with the [Healthcare Diagnosis DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarediagnosisdmo-dmo.md) `Id` field.
- **HealthConditionId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.
- **DischargeDiagnosisCode** has a FOREIGNKEY relationship with the [Healthcare Diagnosis DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarediagnosisdmo-dmo.md) `Id` field.
- **DischargeDiagnosisCodeSetId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **DischargeDiagnosisCodeSetId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **DiagnosisCodeSetId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.


## Fields

- [CareRequestCaseID](#carerequestcaseid)
- [CareRequestId](#carerequestid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CodeDescriptionText](#codedescriptiontext)
- [CodeTypeIdentifierText](#codetypeidentifiertext)
- [CodeTypeText](#codetypetext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiagnosisCodeId](#diagnosiscodeid)
- [DiagnosisCodeSetId](#diagnosiscodesetid)
- [DiagnosisCodeSetObject](#diagnosiscodesetobject)
- [DiagnosisEffectiveDateTime](#diagnosiseffectivedatetime)
- [DiagnosisEndDateTime](#diagnosisenddatetime)
- [DischargeCode](#dischargecode)
- [DischargeCodeDescription](#dischargecodedescription)
- [DischargeCodeType](#dischargecodetype)
- [DischargeCodeTypeIdentifier](#dischargecodetypeidentifier)
- [DischargeDiagnosisCode](#dischargediagnosiscode)
- [DischargeDiagnosisCodeSetId](#dischargediagnosiscodesetid)
- [DischargeDiagnosisEffectiveDateTime](#dischargediagnosiseffectivedatetime)
- [DischargeDiagnosisEndDateTime](#dischargediagnosisenddatetime)
- [DischargeDiagnosticCodeSetObject](#dischargediagnosticcodesetobject)
- [HealthConditionId](#healthconditionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDiagnosisPrimary](#isdiagnosisprimary)
- [IsDischargeDiagnosisPrimary](#isdischargediagnosisprimary)
- [IsModifiedDiagnosisPrimary](#ismodifieddiagnosisprimary)
- [KQ_CareRequestCaseID](#kq_carerequestcaseid)
- [KQ_CareRequestId](#kq_carerequestid)
- [KQ_DiagnosisCodeId](#kq_diagnosiscodeid)
- [KQ_DiagnosisCodeSetId](#kq_diagnosiscodesetid)
- [KQ_DischargeDiagnosisCode](#kq_dischargediagnosiscode)
- [KQ_DischargeDiagnosisCodeSetId](#kq_dischargediagnosiscodesetid)
- [KQ_HealthConditionId](#kq_healthconditionid)
- [KQ_Id](#kq_id)
- [KQ_ModifiedDiagnosisCodeId](#kq_modifieddiagnosiscodeid)
- [KQ_ModifiedDiagnosisCodesetId](#kq_modifieddiagnosiscodesetid)
- [ModifiedCode](#modifiedcode)
- [ModifiedCodeDescription](#modifiedcodedescription)
- [ModifiedCodeType](#modifiedcodetype)
- [ModifiedCodeTypeIdentifier](#modifiedcodetypeidentifier)
- [ModifiedDiagnosisCodeId](#modifieddiagnosiscodeid)
- [ModifiedDiagnosisCodesetId](#modifieddiagnosiscodesetid)
- [ModifiedDiagnosisCodeSetObject](#modifieddiagnosiscodesetobject)
- [ModifiedDiagnosisEffectiveDate](#modifieddiagnosiseffectivedate)
- [ModifiedDiagnosisEndDate](#modifieddiagnosisenddate)
- [Name](#name)
- [SourceSystem](#sourcesystem)
- [SourceSystemIdentifier](#sourcesystemidentifier)

### CareRequestCaseID

- **Field API Name:** `ssot__CareRequestCaseID__c`
- **Data Type:** TEXT
- **Description:** Case related to the care request. This is a relationship field. Maximum size is 36 characters.

### CareRequestId

- **Field API Name:** `ssot__CareRequestId__c`
- **Data Type:** TEXT
- **Description:** Required. Care request for the diagnosis. This is a relationship field. Maximum size is 36 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CodeDescriptionText

- **Field API Name:** `ssot__CodeDescriptionText__c`
- **Data Type:** TEXT
- **Description:** Diagnosis code description. Maximum size is 255 characters.

### CodeTypeIdentifierText

- **Field API Name:** `ssot__CodeTypeIdentifierText__c`
- **Data Type:** TEXT
- **Description:** ID of the code type for the diagnosis. Maximum size is 255 characters.

### CodeTypeText

- **Field API Name:** `ssot__CodeTypeText__c`
- **Data Type:** TEXT
- **Description:** Code type for the diagnosis. Possible values are: - ICD-10-CM Maximum size is 255 characters.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiagnosisCodeId

- **Field API Name:** `ssot__DiagnosisCodeId__c`
- **Data Type:** TEXT
- **Description:** Diagnosis code at initial treatment. DiagnosisCodeId will be deprecated in a future release, so use DiagnosisCodeSetId instead. This is a relationship field. This is a One to One (1:1) relationship field. CareDiagnosiss is the relationship name and Healthcare Diagnosis is the referenced object. Maximum size is 36 characters.

### DiagnosisCodeSetId

- **Field API Name:** `ssot__DiagnosisCodeSetId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the diagnosis code set. This is a polymorphic relationship field. Maximum size is 15 characters.

### DiagnosisCodeSetObject

- **Field API Name:** `ssot__DiagnosisCodeSetObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Diagnosis Code Set field record.

### DiagnosisEffectiveDateTime

- **Field API Name:** `ssot__DiagnosisEffectiveDateTime__c`
- **Data Type:** DATEONLY
- **Description:** Effective date for the diagnosis.

### DiagnosisEndDateTime

- **Field API Name:** `ssot__DiagnosisEndDateTime__c`
- **Data Type:** DATEONLY
- **Description:** Termination date for the diagnosis.

### DischargeCode

- **Field API Name:** `ssot__DischargeCode__c`
- **Data Type:** TEXT
- **Description:** Discharge diagnosis code.

### DischargeCodeDescription

- **Field API Name:** `ssot__DischargeCodeDescription__c`
- **Data Type:** TEXT
- **Description:** Description of the discharge diagnosis code.

### DischargeCodeType

- **Field API Name:** `ssot__DischargeCodeType__c`
- **Data Type:** TEXT
- **Description:** Code type for the discharge diagnosis. Possible values are: - ICD-10-CM Maximum size is 40 characters.

### DischargeCodeTypeIdentifier

- **Field API Name:** `ssot__DischargeCodeTypeIdentifier__c`
- **Data Type:** TEXT
- **Description:** ID of the code type for the discharge diagnosis.

### DischargeDiagnosisCode

- **Field API Name:** `ssot__DischargeDiagnosisCode__c`
- **Data Type:** TEXT
- **Description:** Diagnosis code at discharge. This is a relationship field.

### DischargeDiagnosisCodeSetId

- **Field API Name:** `ssot__DischargeDiagnosisCodeSetId__c`
- **Data Type:** TEXT
- **Description:** The code set associated with the discharge diagnosis. This field is a polymorphic relationship field. Maximum size is 15 characters.

### DischargeDiagnosisEffectiveDateTime

- **Field API Name:** `ssot__DischargeDiagnosisEffectiveDateTime__c`
- **Data Type:** DATEONLY
- **Description:** Effective date for the diagnosis at discharge.

### DischargeDiagnosisEndDateTime

- **Field API Name:** `ssot__DischargeDiagnosisEndDateTime__c`
- **Data Type:** DATEONLY
- **Description:** Termination date for the diagnosis at discharge.

### DischargeDiagnosticCodeSetObject

- **Field API Name:** `ssot__DischargeDiagnosticCodeSetObject__c`
- **Data Type:** TEXT
- **Description:** Discharge Diagnostic Code Set.

### HealthConditionId

- **Field API Name:** `ssot__HealthConditionId__c`
- **Data Type:** TEXT
- **Description:** The health condition that's associated with the member. This is a One to One (1:1) relationship field. CareDiagnosiss is the relationship name and Patient Health Condition is the referenced object. Maximum size is 15 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareRequestDiagnosis record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDiagnosisPrimary

- **Field API Name:** `ssot__IsDiagnosisPrimary__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this is the primary diagnosis.

### IsDischargeDiagnosisPrimary

- **Field API Name:** `ssot__IsDischargeDiagnosisPrimary__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this is the primary diagnosis at discharge.

### IsModifiedDiagnosisPrimary

- **Field API Name:** `ssot__IsModifiedDiagnosisPrimary__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this is modfied diagnosis is the primary diagnosis.

### KQ_CareRequestCaseID

- **Field API Name:** `KQ_CareRequestCaseID__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareRequestCaseID

### KQ_CareRequestId

- **Field API Name:** `KQ_CareRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareRequestId

### KQ_DiagnosisCodeId

- **Field API Name:** `KQ_DiagnosisCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiagnosisCodeId

### KQ_DiagnosisCodeSetId

- **Field API Name:** `KQ_DiagnosisCodeSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiagnosisCodeSetId

### KQ_DischargeDiagnosisCode

- **Field API Name:** `KQ_DischargeDiagnosisCode__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DischargeDiagnosisCode

### KQ_DischargeDiagnosisCodeSetId

- **Field API Name:** `KQ_DischargeDiagnosisCodeSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DischargeDiagnosisCodeSetId

### KQ_HealthConditionId

- **Field API Name:** `KQ_HealthConditionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthConditionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ModifiedDiagnosisCodeId

- **Field API Name:** `KQ_ModifiedDiagnosisCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ModifiedDiagnosisCodeId

### KQ_ModifiedDiagnosisCodesetId

- **Field API Name:** `KQ_ModifiedDiagnosisCodesetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ModifiedDiagnosisCodesetId

### ModifiedCode

- **Field API Name:** `ssot__ModifiedCode__c`
- **Data Type:** TEXT
- **Description:** Modified diagnosis code.

### ModifiedCodeDescription

- **Field API Name:** `ssot__ModifiedCodeDescription__c`
- **Data Type:** TEXT
- **Description:** Modified diagnosis code description.

### ModifiedCodeType

- **Field API Name:** `ssot__ModifiedCodeType__c`
- **Data Type:** TEXT
- **Description:** Code type for the modified diagnosis. Possible values are: - ICD-10-CM Maximum size is 40 characters.

### ModifiedCodeTypeIdentifier

- **Field API Name:** `ssot__ModifiedCodeTypeIdentifier__c`
- **Data Type:** TEXT
- **Description:** ID of the code type for the modified diagnosis.

### ModifiedDiagnosisCodeId

- **Field API Name:** `ssot__ModifiedDiagnosisCodeId__c`
- **Data Type:** TEXT
- **Description:** ID of the code type for the modified diagnosis. ModifiedDiagnosisCodeId will be deprecated in a future release, so use ModifiedDiagnosisCodeSetId instead. This is a One to One (1:1) relationship field. CareDiagnosis is the relationship name and Healthcare Diagnosis is the referenced object. Maximum size is 36 characters.

### ModifiedDiagnosisCodesetId

- **Field API Name:** `ssot__ModifiedDiagnosisCodesetId__c`
- **Data Type:** TEXT
- **Description:** Modified diagnosis code set associated with the diagnosis. This is a polymorphic relationship field. Maximum size is 15 characters.

### ModifiedDiagnosisCodeSetObject

- **Field API Name:** `ssot__ModifiedDiagnosisCodeSetObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Modified Code Set Id field record.

### ModifiedDiagnosisEffectiveDate

- **Field API Name:** `ssot__ModifiedDiagnosisEffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** Modified effective date for the diagnosis.

### ModifiedDiagnosisEndDate

- **Field API Name:** `ssot__ModifiedDiagnosisEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Modified termination date for the diagnosis.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the diagnosis code. Maximum size is 255 characters.

### SourceSystem

- **Field API Name:** `ssot__SourceSystem__c`
- **Data Type:** TEXT
- **Description:** System this request was sourced from. Maximum size is 255 characters.

### SourceSystemIdentifier

- **Field API Name:** `ssot__SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** ID of the system from which the request was sourced. Maximum size is 255 characters.
