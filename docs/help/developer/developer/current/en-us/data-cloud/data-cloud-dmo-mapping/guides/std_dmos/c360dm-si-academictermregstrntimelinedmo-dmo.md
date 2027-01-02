---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2033e0d104ac609f9eefdb9be33d0c80b6874e6e160feea2c7399825bbe0d607
title: Academic Term Registration Timeline DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-academictermregstrntimelinedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermregstrntimelinedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af2dd5adbc126c9541ae71b170d929a8b0569303617110985b57fa3c1141c99b
products:
  - Data 360
---
# Academic Term Registration Timeline DMO

## Object Properties

**Object API Name:** `ssot__AcademicTermRegstrnTimeline__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AcademicTermId** has a FOREIGNKEY relationship with the [Academic Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.md) `Id` field.


## Fields

- [AcademicTermId](#academictermid)
- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDefault](#isdefault)
- [IsPublished](#ispublished)
- [KQ_AcademicTermId](#kq_academictermid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [RegistrationCloseDate](#registrationclosedate)
- [RegistrationOpenDate](#registrationopendate)
- [StudentAcademicLevel](#studentacademiclevel)
- [StudyYearClassification](#studyyearclassification)

### AcademicTermId

- **Field API Name:** `ssot__AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** The academic term associated with the academic term registration timeline.

### Category

- **Field API Name:** `ssot__Category__c`
- **Data Type:** TEXT
- **Description:** The category of the application timeline associated with the Academic Term Registration Timeline. Possible values include Grant Application, Letter of Intent, and Regular Decision.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the Academic Term Registration Timeline.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AcademicTermRegstrnTimeline record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDefault

- **Field API Name:** `ssot__IsDefault__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the Academic Term Registration Timeline is the default for the associated academic term (true) or not (false).

### IsPublished

- **Field API Name:** `ssot__IsPublished__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the Academic Term Registration Timeline is published (true) or not (false).

### KQ_AcademicTermId

- **Field API Name:** `KQ_AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the academic term registration timeline.

### RegistrationCloseDate

- **Field API Name:** `ssot__RegistrationCloseDate__c`
- **Data Type:** DATEONLY
- **Description:** The date registration closes.

### RegistrationOpenDate

- **Field API Name:** `ssot__RegistrationOpenDate__c`
- **Data Type:** DATEONLY
- **Description:** The date registration opens.

### StudentAcademicLevel

- **Field API Name:** `ssot__StudentAcademicLevel__c`
- **Data Type:** TEXT
- **Description:** The corresponding student academic level of the academic term enrollment. Possible values include Pre-K/Preschool, Elementary, and Middle School.

### StudyYearClassification

- **Field API Name:** `ssot__StudyYearClassification__c`
- **Data Type:** TEXT
- **Description:** The corresponding study year classification of the academic term enrollment. Possible values include Freshman, Sophomore, and Junior.
