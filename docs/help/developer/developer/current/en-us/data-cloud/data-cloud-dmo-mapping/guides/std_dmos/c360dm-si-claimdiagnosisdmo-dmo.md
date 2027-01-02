---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a5b2097c12636dfa1dedb326998e3c5c661cadd6faea4af1f067c1c83baaeac
title: Claim Diagnosis DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-claimdiagnosisdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimdiagnosisdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3571f099ca2ac97b14214d19899ec41cfea7987aa50d2661f020d009874363be
products:
  - Data 360
---
# Claim Diagnosis DMO

## Object Properties

**Object API Name:** `ssot__ClaimDiagnosis__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ClaimId** has a FOREIGNKEY relationship with the [Claim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimdmo-dmo.md) `Id` field.
- **DiagnosisReferenceRecordId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.
- **ClaimItemId** has a FOREIGNKEY relationship with the [Claim Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimitemdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClaimId](#claimid)
- [ClaimItemId](#claimitemid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiagnosisReferenceObject](#diagnosisreferenceobject)
- [DiagnosisReferenceRecordId](#diagnosisreferencerecordid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ClaimId](#kq_claimid)
- [KQ_ClaimItemId](#kq_claimitemid)
- [KQ_DiagnosisReferenceRecordId](#kq_diagnosisreferencerecordid)
- [KQ_Id](#kq_id)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClaimId

- **Field API Name:** `ssot__ClaimId__c`
- **Data Type:** TEXT
- **Description:** The parent claim record for which diagnosis information is being captured.

### ClaimItemId

- **Field API Name:** `ClaimItemId__c`
- **Data Type:** TEXT
- **Description:** The claim item associated with this diagnosis.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiagnosisReferenceObject

- **Field API Name:** `ssot__DiagnosisReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Diagnosis Reference Record field.

### DiagnosisReferenceRecordId

- **Field API Name:** `ssot__DiagnosisReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** The associated diagnosis record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClaimDiagnosis record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ClaimId

- **Field API Name:** `KQ_ClaimId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimId

### KQ_ClaimItemId

- **Field API Name:** `KQ_ClaimItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimItemId

### KQ_DiagnosisReferenceRecordId

- **Field API Name:** `KQ_DiagnosisReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiagnosisReferenceRecordId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
