---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8eb49b3ea29f90d3ee77ce26cc024e05b45070f7603c0e399eb443b9ac8dd19f
title: Patient Med Recile Stmt Recommendation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-patientmedrecilestmtrecommendationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedrecilestmtrecommendationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8998736536b26e28597e89d67d54fef100f387053b789d1cc06a7bfaf053383b
products:
  - Data 360
---
# Patient Med Recile Stmt Recommendation DMO

## Object Properties

**Object API Name:** `ssot__PatientMedRecileStmtRecommendation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MedicationReconciliationId** has a FOREIGNKEY relationship with the [Patient Medication Reconciliation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationreconciliationdmo-dmo.md) `Id` field.
- **MedicationRecileRecmdId** has a FOREIGNKEY relationship with the [Patient Medication Recon Recommendation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedreconrecommendationdmo-dmo.md) `Id` field.
- **MedicationStatementId** has a FOREIGNKEY relationship with the [Patient Medication Statement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationstatementdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_MedicationRecileRecmdId](#kq_medicationrecilerecmdid)
- [KQ_MedicationReconciliationId](#kq_medicationreconciliationid)
- [KQ_MedicationStatementId](#kq_medicationstatementid)
- [MedicationRecileRecmdId](#medicationrecilerecmdid)
- [MedicationReconciliationId](#medicationreconciliationid)
- [MedicationStatementId](#medicationstatementid)
- [Name](#name)
- [SourceSysModifiedDateTime](#sourcesysmodifieddatetime)
- [SourceSystemName](#sourcesystemname)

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PatientMedRecileStmtRecommendation record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MedicationRecileRecmdId

- **Field API Name:** `KQ_MedicationRecileRecmdId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicationRecileRecmdId

### KQ_MedicationReconciliationId

- **Field API Name:** `KQ_MedicationReconciliationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicationReconciliationId

### KQ_MedicationStatementId

- **Field API Name:** `KQ_MedicationStatementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MedicationStatementId

### MedicationRecileRecmdId

- **Field API Name:** `ssot__MedicationRecileRecmdId__c`
- **Data Type:** TEXT
- **Description:** This field is to reference medication recommendation.

### MedicationReconciliationId

- **Field API Name:** `ssot__MedicationReconciliationId__c`
- **Data Type:** TEXT
- **Description:** This field is to reference the reconcilation.

### MedicationStatementId

- **Field API Name:** `ssot__MedicationStatementId__c`
- **Data Type:** TEXT
- **Description:** This field is to reference medication statement.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Medication Reconciliation Statement Recommendation.

### SourceSysModifiedDateTime

- **Field API Name:** `ssot__SourceSysModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** It is to store last modified data time of the external record in source system.

### SourceSystemName

- **Field API Name:** `ssot__SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** It is to store external source system name from where the data being imported to salesforce.
