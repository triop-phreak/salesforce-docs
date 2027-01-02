---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dddc14aa6c2b09704c7729ad5c5f49a41ebd2b1b337eaffa113cc0f820a309c
title: Academic Term DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-academictermdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61be4482f0e6d3df90470d1be3804d9b4b7bd705f8ed0cf37ebe9e164278602e
products:
  - Data 360
---
# Academic Term DMO

## Object Properties

**Object API Name:** `ssot__AcademicTerm__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AcademicYearId** has a FOREIGNKEY relationship with the [Academic Year DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academicyeardmo-dmo.md) `Id` field.
- **ParentAcademicTermId** has a FOREIGNKEY relationship with the [Academic Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.md) `Id` field.


## Fields

- [AcademicTermSeason](#academictermseason)
- [AcademicTermType](#academictermtype)
- [AcademicYearId](#academicyearid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [GradingPeriodSequenceNumber](#gradingperiodsequencenumber)
- [Id](#id)
- [InstructionalDaysCount](#instructionaldayscount)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_AcademicYearId](#kq_academicyearid)
- [KQ_Id](#kq_id)
- [KQ_ParentAcademicTermId](#kq_parentacademictermid)
- [LateRegistrationDateTime](#lateregistrationdatetime)
- [Name](#name)
- [ParentAcademicTermId](#parentacademictermid)
- [RegistrationCloseDateTime](#registrationclosedatetime)
- [RegistrationOpenDateTime](#registrationopendatetime)
- [StartDate](#startdate)

### AcademicTermSeason

- **Field API Name:** `ssot__AcademicTermSeason__c`
- **Data Type:** TEXT
- **Description:** The season related to the Academic Term.

### AcademicTermType

- **Field API Name:** `ssot__AcademicTermType__c`
- **Data Type:** TEXT
- **Description:** The type of the Academic Terms. Possible values include School Year, Semester, Quarter, and Part of Term.

### AcademicYearId

- **Field API Name:** `ssot__AcademicYearId__c`
- **Data Type:** TEXT
- **Description:** The academic year that's associated with the Academic Term.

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
- **Description:** The description of the Academic Term.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The last day of the Term.

### GradingPeriodSequenceNumber

- **Field API Name:** `ssot__GradingPeriodSequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The order in which this Term falls within a larger Parent Term. For example, 1 for the first quarter or 2 for the second quarter.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AcademicTerm record. Maximum size is 36 characters.

### InstructionalDaysCount

- **Field API Name:** `ssot__InstructionalDaysCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of days of instruction in the term.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the Academic Term is active (true) or not (false).

### KQ_AcademicYearId

- **Field API Name:** `KQ_AcademicYearId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicYearId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentAcademicTermId

- **Field API Name:** `KQ_ParentAcademicTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentAcademicTermId

### LateRegistrationDateTime

- **Field API Name:** `ssot__LateRegistrationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when applications are considered as late submissions.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Academic Term.

### ParentAcademicTermId

- **Field API Name:** `ssot__ParentAcademicTermId__c`
- **Data Type:** TEXT
- **Description:** An Academic Term is a portion of an academic year, the time during which an educational institution holds classes. In most countries, the academic year begins in late summer or early autumn and ends during the following spring or summer.

### RegistrationCloseDateTime

- **Field API Name:** `ssot__RegistrationCloseDateTime__c`
- **Data Type:** DATETIME
- **Description:** The last date for students to register for the Academic Term.

### RegistrationOpenDateTime

- **Field API Name:** `ssot__RegistrationOpenDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when students can begin to register for the Academic Term.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The first day of the Academic Term.
