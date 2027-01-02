---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba8d4d19afadd5523df3d2ce94c2c63b81745b823a906159b1f067c6f57b87bc
title: Saved Application Reference DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-savedapplicationreferencedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-savedapplicationreferencedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be3e52d35ab1980454715f831ca46fdab0098ab7f312566a1055051de777061f
products:
  - Data 360
---
# Saved Application Reference DMO

## Object Properties

**Object API Name:** `ssot__SavedApplicationReference__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubmittedByContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ProgramTermApplnTimelineId** has a FOREIGNKEY relationship with the [Program Term Application Timeline DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programtermapplicationtimelinedmo-dmo.md) `Id` field.
- **BusinessAccountNameId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ApplicantId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [ApplicantId](#applicantid)
- [ApplicationCategory](#applicationcategory)
- [ApplicationNameText](#applicationnametext)
- [ApplicationType](#applicationtype)
- [BusinessAccountNameId](#businessaccountnameid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsSubmitted](#issubmitted)
- [KQ_ApplicantId](#kq_applicantid)
- [KQ_BusinessAccountNameId](#kq_businessaccountnameid)
- [KQ_Id](#kq_id)
- [KQ_ProgramTermApplnTimelineId](#kq_programtermapplntimelineid)
- [KQ_SubmittedByContactId](#kq_submittedbycontactid)
- [Name](#name)
- [ProgramTermApplnTimelineId](#programtermapplntimelineid)
- [SavedApplicationUrl](#savedapplicationurl)
- [SubmissionDate](#submissiondate)
- [SubmittedByContactId](#submittedbycontactid)

### ApplicantId

- **Field API Name:** `ssot__ApplicantId__c`
- **Data Type:** TEXT
- **Description:** The contact record associated with the person who submitted the application.

### ApplicationCategory

- **Field API Name:** `ssot__ApplicationCategory__c`
- **Data Type:** TEXT
- **Description:** The category of the application based on the admission decision period.

### ApplicationNameText

- **Field API Name:** `ssot__ApplicationNameText__c`
- **Data Type:** TEXT
- **Description:** Title of the saved application.

### ApplicationType

- **Field API Name:** `ssot__ApplicationType__c`
- **Data Type:** TEXT
- **Description:** The type of application.

### BusinessAccountNameId

- **Field API Name:** `ssot__BusinessAccountNameId__c`
- **Data Type:** TEXT
- **Description:** Reference to the business for which the application is saved.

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
- **Description:** Required. A unique, system-generated identifier for this SavedApplicationReference record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsSubmitted

- **Field API Name:** `ssot__IsSubmitted__c`
- **Data Type:** BOOLEAN
- **Description:** Set to true if Application is submitted.

### KQ_ApplicantId

- **Field API Name:** `KQ_ApplicantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicantId

### KQ_BusinessAccountNameId

- **Field API Name:** `KQ_BusinessAccountNameId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BusinessAccountNameId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProgramTermApplnTimelineId

- **Field API Name:** `KQ_ProgramTermApplnTimelineId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramTermApplnTimelineId

### KQ_SubmittedByContactId

- **Field API Name:** `KQ_SubmittedByContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubmittedByContactId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Saved Application Reference.

### ProgramTermApplnTimelineId

- **Field API Name:** `ssot__ProgramTermApplnTimelineId__c`
- **Data Type:** TEXT
- **Description:** The Program Term Application Timeline associated with a Preliminary Application Reference.

### SavedApplicationUrl

- **Field API Name:** `ssot__SavedApplicationUrl__c`
- **Data Type:** TEXT
- **Description:** Relative path of the saved application.

### SubmissionDate

- **Field API Name:** `ssot__SubmissionDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the application was submitted.

### SubmittedByContactId

- **Field API Name:** `ssot__SubmittedByContactId__c`
- **Data Type:** TEXT
- **Description:** Application can be submitted by a contact.
