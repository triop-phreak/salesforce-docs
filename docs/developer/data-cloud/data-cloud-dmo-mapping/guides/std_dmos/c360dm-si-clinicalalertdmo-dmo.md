---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9e72f5c7a3bb2d650f0e5677cf3f0427df0ffbc38ae947484ce4afa1b021dc1
title: Clinical Alert DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-clinicalalertdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalalertdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff1b4b9702d07a79faa3998d0e5214a92fbe37c5db81c547e89cb2523658d5ad
products:
  - Data 360
---
# Clinical Alert DMO

A clinical alert or flag raised about a patient, healthcare provider, or other clinical context, identified by a unique record Id.

## Object Properties

**Object API Name:** `ssot__ClinicalAlert__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Patient DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientdmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Patient Medical Procedure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicalproceduredmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Medication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicationdmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **RaisedById** has a FOREIGNKEY relationship with the [Patient Registered Device DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientregistereddevicedmo-dmo.md) `Id` field.
- **RaisedById** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **CodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **RaisedById** has a FOREIGNKEY relationship with the [Healthcare Practitioner Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarepractitionerfacilitydmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalAlertCodeDescription](#clinicalalertcodedescription)
- [ClinicalAlertIssueCategory](#clinicalalertissuecategory)
- [ClinicalAlertStatus](#clinicalalertstatus)
- [ClinicalEncounterId](#clinicalencounterid)
- [CodeId](#codeid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_CodeId](#kq_codeid)
- [KQ_Id](#kq_id)
- [KQ_RaisedById](#kq_raisedbyid)
- [KQ_SubjectId](#kq_subjectid)
- [Name](#name)
- [RaisedById](#raisedbyid)
- [RaisedByObject](#raisedbyobject)
- [StartDate](#startdate)
- [SubjectId](#subjectid)
- [SubjectObject](#subjectobject)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalAlertCodeDescription

- **Field API Name:** `ssot__ClinicalAlertCodeDescription__c`
- **Data Type:** TEXT
- **Description:** The coded textual component of the flag to display to the user.

### ClinicalAlertIssueCategory

- **Field API Name:** `ssot__ClinicalAlertIssueCategory__c`
- **Data Type:** TEXT
- **Description:** Groups of Clinical Alert Issue Codes. Values include: Diet, Clinical, Drug, Administrative, Research, and Safety.

### ClinicalAlertStatus

- **Field API Name:** `ssot__ClinicalAlertStatus__c`
- **Data Type:** TEXT
- **Description:** The state of a Clinical Alert. Values: Active, Inactive, Entered-in-error.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** An encounter is an interaction between a patient and healthcare provider(s) for the purpose of providing healthcare service(s) or assessing the health status of a patient.

### CodeId

- **Field API Name:** `ssot__CodeId__c`
- **Data Type:** TEXT
- **Description:** The coded value component of the flag to display to the user.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** When the alert condition ended.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClinicalAlert record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ClinicalEncounterId

- **Field API Name:** `KQ_ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterId

### KQ_CodeId

- **Field API Name:** `KQ_CodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RaisedById

- **Field API Name:** `KQ_RaisedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RaisedById

### KQ_SubjectId

- **Field API Name:** `KQ_SubjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubjectId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Clinical Alert.

### RaisedById

- **Field API Name:** `ssot__RaisedById__c`
- **Data Type:** TEXT
- **Description:** The Care Program that the team member was assigned.

### RaisedByObject

- **Field API Name:** `ssot__RaisedByObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the field Raised By record.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATETIME
- **Description:** When the alert condition began.

### SubjectId

- **Field API Name:** `ssot__SubjectId__c`
- **Data Type:** TEXT
- **Description:** The subject context for whom the clinical alert was created.

### SubjectObject

- **Field API Name:** `ssot__SubjectObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the field Subject record.
