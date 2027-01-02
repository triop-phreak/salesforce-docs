---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b71281134594b5834cda540a15bd7b37aa0baa0d1f48979a803484dc4d538ed
title: Care Determinant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-caredeterminantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caredeterminantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72b3745f6c324318771b9ce5a686bb20b6dc2f9c90b1d9b2907a212e8440afc3
products:
  - Data 360
---
# Care Determinant DMO

## Object Properties

**Object API Name:** `ssot__CareDeterminant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PatientId** has a FOREIGNKEY relationship with the [Patient DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [CareDeterminantPriority](#caredeterminantpriority)
- [CareDeterminantType](#caredeterminanttype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_PatientId](#kq_patientid)
- [Name](#name)
- [PatientId](#patientid)
- [SurveyResponseId](#surveyresponseid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** a person receiving or registered to receive medical treatment.

### CareDeterminantPriority

- **Field API Name:** `ssot__CareDeterminantPriority__c`
- **Data Type:** TEXT
- **Description:** The priority of a Care Barrier. Values: Low, Medium or High.

### CareDeterminantType

- **Field API Name:** `ssot__CareDeterminantType__c`
- **Data Type:** TEXT
- **Description:** The standard, defined list of determinants of health maintained by an organization. Examples (category): Child care (Social), Clothing  (Social), Drug use (Behavior), and Physical activity (Behavior).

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
- **Description:** Required. A unique, system-generated identifier for this CareDeterminant record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Whether this care determinant is active.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PatientId

- **Field API Name:** `KQ_PatientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the care determinant.

### PatientId

- **Field API Name:** `ssot__PatientId__c`
- **Data Type:** TEXT
- **Description:** The Identifier for the patient or member.

### SurveyResponseId

- **Field API Name:** `ssot__SurveyResponseId__c`
- **Data Type:** TEXT
- **Description:** The survey response related to the determinant.
