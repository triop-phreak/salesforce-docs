---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 595318c0383847f665d522f3ce59d2f9e1f38b744b3075f6299d373db6984b49
title: PatientMedicalProcedureIdentifier DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-patientmedicalprocedureidentifierdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicalprocedureidentifierdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45324f2acf1487d96c58e1126c944b741727ded8139ad8b5fea5d624f3f1e72d
products:
  - Data 360
---
# PatientMedicalProcedureIdentifier DMO

## Object Properties

**Object API Name:** `ssot__PatientMedicalProcedureIdentifier__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IdentifierTypeCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **IdentifierTypeCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **PatientMedicalProcedureId** has a FOREIGNKEY relationship with the [Patient Medical Procedure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicalproceduredmo-dmo.md) `Id` field.
- **IssuingAuthorityId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDateTime](#effectiveenddatetime)
- [EffectiveStartDateTime](#effectivestartdatetime)
- [Id](#id)
- [IdentifierKeyText](#identifierkeytext)
- [IdentifierTypeCodeId](#identifiertypecodeid)
- [IdentifierTypeCodeObject](#identifiertypecodeobject)
- [IdentifierUsageType](#identifierusagetype)
- [IdentifierValueText](#identifiervaluetext)
- [InternalOrganizationId](#internalorganizationid)
- [IssuingAuthorityId](#issuingauthorityid)
- [KQ_Id](#kq_id)
- [KQ_IdentifierTypeCodeId](#kq_identifiertypecodeid)
- [KQ_IssuingAuthorityId](#kq_issuingauthorityid)
- [KQ_PatientMedicalProcedureId](#kq_patientmedicalprocedureid)
- [Name](#name)
- [PatientMedicalProcedureId](#patientmedicalprocedureid)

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

### EffectiveEndDateTime

- **Field API Name:** `ssot__EffectiveEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time from when the identifier is no longer valid.

### EffectiveStartDateTime

- **Field API Name:** `ssot__EffectiveStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time from when the identifier is valid.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PatientMedicalProcedureIdentifier record. Maximum size is 15 characters.

### IdentifierKeyText

- **Field API Name:** `ssot__IdentifierKeyText__c`
- **Data Type:** TEXT
- **Description:** A unique key assigned to the identifier record. This is a calculated field.

### IdentifierTypeCodeId

- **Field API Name:** `ssot__IdentifierTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the type of ID the identifier is.

### IdentifierTypeCodeObject

- **Field API Name:** `ssot__IdentifierTypeCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Identifier Type Code field record.

### IdentifierUsageType

- **Field API Name:** `ssot__IdentifierUsageType__c`
- **Data Type:** TEXT
- **Description:** The type of use of the ID.

### IdentifierValueText

- **Field API Name:** `ssot__IdentifierValueText__c`
- **Data Type:** TEXT
- **Description:** The value of the identifier.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IssuingAuthorityId

- **Field API Name:** `ssot__IssuingAuthorityId__c`
- **Data Type:** TEXT
- **Description:** The authorized body that's sued the identifier.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IdentifierTypeCodeId

- **Field API Name:** `KQ_IdentifierTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IdentifierTypeCodeId

### KQ_IssuingAuthorityId

- **Field API Name:** `KQ_IssuingAuthorityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IssuingAuthorityId

### KQ_PatientMedicalProcedureId

- **Field API Name:** `KQ_PatientMedicalProcedureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientMedicalProcedureId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the identifier.

### PatientMedicalProcedureId

- **Field API Name:** `ssot__PatientMedicalProcedureId__c`
- **Data Type:** TEXT
- **Description:** Parent Patient Medical Procedure for which the identifier is associated with.
