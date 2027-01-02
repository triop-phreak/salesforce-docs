---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59a26f1e6c8b60d52a589466487389d91f71a5fba9c934d44137dd6b6fbee8ad
title: Educ Institution Offering DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-educinstitutionofferingdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-educinstitutionofferingdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d8de39bd664067aaa031ec3b46c6fd21ac6e26f48aeb8ba7afe28f8104912b1
products:
  - Data 360
---
# Educ Institution Offering DMO

Represents a junction between an institution's account and other objects, such as program, learning program, and academic term.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EducInstitutionOffering_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AcademicTermId** has a FOREIGNKEY relationship with the [Academic Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.md) `Id` field.
- **ApplicationTimelineId** has a FOREIGNKEY relationship with the [Application Timeline DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationtimelinedmo-dmo.md) `Id` field.
- **EducInstitutionAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ProgramId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **ProgramTermApplnTimelineId** has a FOREIGNKEY relationship with the [Program Term Application Timeline DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programtermapplicationtimelinedmo-dmo.md) `Id` field.


## Fields

- [AcademicTermId](#academictermid)
- [ApplicationTimelineId](#applicationtimelineid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EducationalInstitutionOfferingName](#educationalinstitutionofferingname)
- [EducInstitutionAccountId](#educinstitutionaccountid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsPubliclySearchable](#ispubliclysearchable)
- [KQ_AcademicTermId](#kq_academictermid)
- [KQ_ApplicationTimelineId](#kq_applicationtimelineid)
- [KQ_EducInstitutionAccountId](#kq_educinstitutionaccountid)
- [KQ_Id](#kq_id)
- [KQ_ProgramId](#kq_programid)
- [KQ_ProgramTermApplnTimelineId](#kq_programtermapplntimelineid)
- [LearningProgramId](#learningprogramid)
- [ProgramId](#programid)
- [ProgramTermApplnTimelineId](#programtermapplntimelineid)
- [StartDate](#startdate)

### AcademicTermId

- **Field API Name:** `AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** The academic term related to the institution offering.

### ApplicationTimelineId

- **Field API Name:** `ApplicationTimelineId__c`
- **Data Type:** TEXT
- **Description:** The application timeline related to the institution offering.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EducationalInstitutionOfferingName

- **Field API Name:** `EducationalInstitutionOfferingName__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the institution offering.

### EducInstitutionAccountId

- **Field API Name:** `EducInstitutionAccountId__c`
- **Data Type:** TEXT
- **Description:** The institution's account related to the institution offering.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the institution offering.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the institution offering is active (true) or not (false).

### IsPubliclySearchable

- **Field API Name:** `IsPubliclySearchable__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the institution offering is publicly searchable (true) or not (false).

### KQ_AcademicTermId

- **Field API Name:** `KQ_AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermId

### KQ_ApplicationTimelineId

- **Field API Name:** `KQ_ApplicationTimelineId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationTimelineId

### KQ_EducInstitutionAccountId

- **Field API Name:** `KQ_EducInstitutionAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EducInstitutionAccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProgramId

- **Field API Name:** `KQ_ProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramId

### KQ_ProgramTermApplnTimelineId

- **Field API Name:** `KQ_ProgramTermApplnTimelineId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramTermApplnTimelineId

### LearningProgramId

- **Field API Name:** `LearningProgramId__c`
- **Data Type:** TEXT
- **Description:** The learning program related to the institution offering.

### ProgramId

- **Field API Name:** `ProgramId__c`
- **Data Type:** TEXT
- **Description:** The program related to the institution offering.

### ProgramTermApplnTimelineId

- **Field API Name:** `ProgramTermApplnTimelineId__c`
- **Data Type:** TEXT
- **Description:** The program term application timeline related to the institution offering.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the institution offering.
