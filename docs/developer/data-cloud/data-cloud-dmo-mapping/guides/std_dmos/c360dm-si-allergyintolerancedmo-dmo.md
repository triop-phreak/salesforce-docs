---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fe3f4bb6efd5008da26b0ead21d8eb38d399f9ee1bb8336f3dc4aa903737e5e
title: Allergy Intolerance DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-allergyintolerancedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-allergyintolerancedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e192adf758e446bf5f7390c9670791051f159b4b5366b59dcf2cd5445dd29e97
products:
  - Data 360
---
# Allergy Intolerance DMO

## Object Properties

**Object API Name:** `ssot__AllergyIntolerance__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **AssertionSourceId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **AssertionSourceId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **RecorderId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **RecorderId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PatientId** has a FOREIGNKEY relationship with the [Patient DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AllergyIntoleranceCategory](#allergyintolerancecategory)
- [AllergyIntoleranceSeverity](#allergyintoleranceseverity)
- [AllergyIntoleranceType](#allergyintolerancetype)
- [AllergyIntoleranceVerificationStatus](#allergyintoleranceverificationstatus)
- [AssertionSourceId](#assertionsourceid)
- [AssertionSourceObject](#assertionsourceobject)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [CodeId](#codeid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_AssertionSourceId](#kq_assertionsourceid)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_CodeId](#kq_codeid)
- [KQ_Id](#kq_id)
- [KQ_PatientId](#kq_patientid)
- [KQ_RecorderId](#kq_recorderid)
- [LastOccurrenceDateTime](#lastoccurrencedatetime)
- [Name](#name)
- [OnsetEndDateTime](#onsetenddatetime)
- [OnsetStartDateTime](#onsetstartdatetime)
- [PatientId](#patientid)
- [RecordCreationDateTime](#recordcreationdatetime)
- [RecorderId](#recorderid)
- [RecordObject](#recordobject)
- [SourceSystem](#sourcesystem)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemModified](#sourcesystemmodified)
- [Status](#status)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of a person who's receiving or is registered to receive medical treatment.

### AllergyIntoleranceCategory

- **Field API Name:** `ssot__AllergyIntoleranceCategory__c`
- **Data Type:** TEXT
- **Description:** Categories of Allergy Intolerance. The categories are based on the HL7 Allergy Intolerance Category. Valid values include Food, Medication, and Biologic.

### AllergyIntoleranceSeverity

- **Field API Name:** `ssot__AllergyIntoleranceSeverity__c`
- **Data Type:** TEXT
- **Description:** The criticality of a patient's allergy intolerance. Values: low, high, unable-to-assess.

### AllergyIntoleranceType

- **Field API Name:** `ssot__AllergyIntoleranceType__c`
- **Data Type:** TEXT
- **Description:** The type of Allergy Intolerance. The type is based on the HL7 Allergy Intolerance Type. Valid values include 785009 for  'Dextranase' and 860009 for 'Immunoglobulin, aggregated'.

### AllergyIntoleranceVerificationStatus

- **Field API Name:** `ssot__AllergyIntoleranceVerificationStatus__c`
- **Data Type:** TEXT
- **Description:** The criticality of a patient's Allergy Intolerance. Valid values include low, high, and unable-to-assess.

### AssertionSourceId

- **Field API Name:** `ssot__AssertionSourceId__c`
- **Data Type:** TEXT
- **Description:** The ID of the person or healthcare provider that asserted the patient's condition.

### AssertionSourceObject

- **Field API Name:** `ssot__AssertionSourceObject__c`
- **Data Type:** TEXT
- **Description:** The name of the object that the Assertion Source record belongs to.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** The ID of a Clinical Encounter. An encounter is an interaction between a patient and one or more healthcare providers for the purpose of providing healthcare services or assessing the health status of the patient.

### CodeId

- **Field API Name:** `ssot__CodeId__c`
- **Data Type:** TEXT
- **Description:** The ID of the code that identifies the Allergy Intolerance based on the HL7 condition code. Valid values include 109006 for 'Anxiety' and and 253005 for 'Sycosis'.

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
- **Description:** Required. A unique, system-generated identifier for the AllergyIntolerance record. Maximum size is 36 characters.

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

### KQ_PatientId

- **Field API Name:** `KQ_PatientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientId

### KQ_RecorderId

- **Field API Name:** `KQ_RecorderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecorderId

### LastOccurrenceDateTime

- **Field API Name:** `ssot__LastOccurrenceDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the allergy symptoms most recently occurred.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Allergy Intolerance.

### OnsetEndDateTime

- **Field API Name:** `ssot__OnsetEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The estimated or actual date and time when the Allergy Intolerance was first observed.

### OnsetStartDateTime

- **Field API Name:** `ssot__OnsetStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the symptoms of the Allergy Inrolerance ended.

### PatientId

- **Field API Name:** `ssot__PatientId__c`
- **Data Type:** TEXT
- **Description:** The ID of the person who received or registered to receive medical treatment for the Allergy Intolerance

### RecordCreationDateTime

- **Field API Name:** `ssot__RecordCreationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The original date and time when the Allergy Intolerance record was created. The value is provided only if the intolerance was recorded in another system.

### RecorderId

- **Field API Name:** `ssot__RecorderId__c`
- **Data Type:** TEXT
- **Description:** The ID of the patient, patient relative, or healthcare provider who recorded or observed the Allergy Intolerance.

### RecordObject

- **Field API Name:** `ssot__RecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the recorder ID field record.

### SourceSystem

- **Field API Name:** `ssot__SourceSystem__c`
- **Data Type:** TEXT
- **Description:** The name of the system the request was sourced from.

### SourceSystemIdentifier

- **Field API Name:** `ssot__SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the system the request was sourced from.

### SourceSystemModified

- **Field API Name:** `ssot__SourceSystemModified__c`
- **Data Type:** DATETIME
- **Description:** The timestamp of the most recent update from the source system.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The clinical status of the Allergy Intolerance.
