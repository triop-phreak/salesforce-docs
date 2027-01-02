---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c080a52255e0962a45514402d25251bb87d234daf475d73136e021c5cea03935
title: Adverse Event Cause DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-adverseeventcausedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adverseeventcausedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6113e881bfe1338a58839c7989889e0dc9c80d45f2d9e8c3de7e0d28ec87072b
products:
  - Data 360
---
# Adverse Event Cause DMO

## Object Properties

**Object API Name:** `ssot__AdverseEventCause__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssessmentMethodCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **AssessmentMethodCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **AdverseEventId** has a FOREIGNKEY relationship with the [Adverse Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adverseeventdmo-dmo.md) `Id` field.
- **AuthoredById** has a FOREIGNKEY relationship with the [Research Study Candidate DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-researchstudycandidatedmo-dmo.md) `Id` field.
- **AuthoredById** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AuthoredById** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **CauseReferenceId** has a FOREIGNKEY relationship with the [Patient Registered Device DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientregistereddevicedmo-dmo.md) `Id` field.
- **CauseReferenceId** has a FOREIGNKEY relationship with the [Patient Medication Statement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationstatementdmo-dmo.md) `Id` field.
- **CauseReferenceId** has a FOREIGNKEY relationship with the [Patient Medical Procedure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicalproceduredmo-dmo.md) `Id` field.
- **CauseReferenceId** has a FOREIGNKEY relationship with the [Patient Immunization DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientimmunizationdmo-dmo.md) `Id` field.
- **CauseReferenceId** has a FOREIGNKEY relationship with the [Medication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-medicationdmo-dmo.md) `Id` field.
- **CauseCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **CauseCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **AuthoredById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CauseReferenceId** has a FOREIGNKEY relationship with the [Research Study DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-researchstudydmo-dmo.md) `Id` field.
- **AuthoredById** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.


## Fields

- [AdverseEventId](#adverseeventid)
- [AssessmentMethodCodeId](#assessmentmethodcodeid)
- [AssessmentMethodCodeObject](#assessmentmethodcodeobject)
- [AuthoredById](#authoredbyid)
- [AuthoredByObject](#authoredbyobject)
- [CauseCodeId](#causecodeid)
- [CauseCodeObject](#causecodeobject)
- [CauseReferenceId](#causereferenceid)
- [CauseReferenceObject](#causereferenceobject)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AdverseEventId](#kq_adverseeventid)
- [KQ_AssessmentMethodCodeId](#kq_assessmentmethodcodeid)
- [KQ_AuthoredById](#kq_authoredbyid)
- [KQ_CauseCodeId](#kq_causecodeid)
- [KQ_CauseReferenceId](#kq_causereferenceid)
- [KQ_Id](#kq_id)
- [Probability](#probability)

### AdverseEventId

- **Field API Name:** `ssot__AdverseEventId__c`
- **Data Type:** TEXT
- **Description:** The adverse event for the Adverse Event Cause.

### AssessmentMethodCodeId

- **Field API Name:** `ssot__AssessmentMethodCodeId__c`
- **Data Type:** TEXT
- **Description:** The assessment method code for the Adverse Event Cause.

### AssessmentMethodCodeObject

- **Field API Name:** `ssot__AssessmentMethodCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Assessment Method Code field record for the Adverse Event Cause.

### AuthoredById

- **Field API Name:** `ssot__AuthoredById__c`
- **Data Type:** TEXT
- **Description:** The ID of the person who authored the Adverse Event Cause.

### AuthoredByObject

- **Field API Name:** `ssot__AuthoredByObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Authored By field record for the Adverse Event Cause.

### CauseCodeId

- **Field API Name:** `ssot__CauseCodeId__c`
- **Data Type:** TEXT
- **Description:** The code of the Adverse Event Cause.

### CauseCodeObject

- **Field API Name:** `ssot__CauseCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Cause Code field record for the Adverse Event Cause.

### CauseReferenceId

- **Field API Name:** `ssot__CauseReferenceId__c`
- **Data Type:** TEXT
- **Description:** The cause of the Adverse Event.

### CauseReferenceObject

- **Field API Name:** `ssot__CauseReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Cause Reference field record for the Adverse Event.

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
- **Description:** Required. A unique, system-generated identifier for the AdverseEventCause record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AdverseEventId

- **Field API Name:** `KQ_AdverseEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AdverseEventId

### KQ_AssessmentMethodCodeId

- **Field API Name:** `KQ_AssessmentMethodCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentMethodCodeId

### KQ_AuthoredById

- **Field API Name:** `KQ_AuthoredById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AuthoredById

### KQ_CauseCodeId

- **Field API Name:** `KQ_CauseCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CauseCodeId

### KQ_CauseReferenceId

- **Field API Name:** `KQ_CauseReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CauseReferenceId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Probability

- **Field API Name:** `ssot__Probability__c`
- **Data Type:** TEXT
- **Description:** The probability that the cause is the reason for the Adverse Event.
