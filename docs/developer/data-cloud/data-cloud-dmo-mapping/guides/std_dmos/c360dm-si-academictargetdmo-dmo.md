---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50bdfe427a1f09b62a1a0c3d5616e5f74877d3a17862b2c85191b8d6728be2bf
title: Academic Target DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-academictargetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictargetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6af95126691eacb0ee99b36e4cfc10c60dfe3518123b97c592003050771443b6
products:
  - Data 360
---
# Academic Target DMO

The Academic Target represents a target for admissions, enrollment, or registration for a specific academic term. The target is anchored to an Academic Term and may be scoped to a Learning program to support overall term level or program specific target tracking

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AcademicTarget_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AcademicTermId** has a FOREIGNKEY relationship with the [Academic Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.md) `Id` field.
- **LearningProgramId** has a FOREIGNKEY relationship with the [Learning Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramdmo-dmo.md) `Id` field.


## Fields

- [AcademicTargetName](#academictargetname)
- [AcademicTermId](#academictermid)
- [AtRiskDate](#atriskdate)
- [AtRiskNumber](#atrisknumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AcademicTermId](#kq_academictermid)
- [KQ_Id](#kq_id)
- [KQ_LearningProgramId](#kq_learningprogramid)
- [LearningProgramId](#learningprogramid)
- [TargetNumber](#targetnumber)
- [TargetScopeType](#targetscopetype)
- [TargetType](#targettype)

### AcademicTargetName

- **Field API Name:** `AcademicTargetName__c`
- **Data Type:** TEXT
- **Description:** The name of the academic target

### AcademicTermId

- **Field API Name:** `AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** The academic term that's associated with the academic target.

### AtRiskDate

- **Field API Name:** `AtRiskDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the academic target is considered at risk if the at-risk threshold hasn't been reached.

### AtRiskNumber

- **Field API Name:** `AtRiskNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number below which the academic target is considered at risk.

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AcademicTermId

- **Field API Name:** `KQ_AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearningProgramId

- **Field API Name:** `KQ_LearningProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningProgramId

### LearningProgramId

- **Field API Name:** `LearningProgramId__c`
- **Data Type:** TEXT
- **Description:** The learning program that's associated with the academic target.

### TargetNumber

- **Field API Name:** `TargetNumber__c`
- **Data Type:** DOUBLE
- **Description:** The numeric goal for the academic target.

### TargetScopeType

- **Field API Name:** `TargetScopeType__c`
- **Data Type:** TEXT
- **Description:** The scope of the academic target. Possible values include Overall and Program.

### TargetType

- **Field API Name:** `TargetType__c`
- **Data Type:** TEXT
- **Description:** The type of recruiting target for the academic target. Possible values include Prospects, Applicants, Admits, Accepts, Enrollees, and Registered.
