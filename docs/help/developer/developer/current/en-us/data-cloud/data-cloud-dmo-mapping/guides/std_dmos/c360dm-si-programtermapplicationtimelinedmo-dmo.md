---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 058a9015a18e782ddba4a6ff02947a23c7ee1a433ccab50c82a1797ae7bb7b52
title: Program Term Application Timeline DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-programtermapplicationtimelinedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programtermapplicationtimelinedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac1ccce5de6105541fb3ae2805fdb3742c8e1d4bd36c7c431d1cc658def90c52
products:
  - Data 360
---
# Program Term Application Timeline DMO

## Object Properties

**Object API Name:** `ssot__ProgramTermApplicationTimeline__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ActionPlanTemplateVersionId** has a FOREIGNKEY relationship with the [Action Plan Template Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionplantemplateversiondmo-dmo.md) `Id` field.
- **AcademicTermId** has a FOREIGNKEY relationship with the [Academic Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.md) `Id` field.
- **LearningProgramPlanId** has a FOREIGNKEY relationship with the [Learning Program Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramplandmo-dmo.md) `Id` field.
- **LearningProgramId** has a FOREIGNKEY relationship with the [Learning Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramdmo-dmo.md) `Id` field.
- **ApplicationTimelineId** has a FOREIGNKEY relationship with the [Application Timeline DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationtimelinedmo-dmo.md) `Id` field.


## Fields

- [AcademicTermId](#academictermid)
- [ActionPlanTemplateVersionId](#actionplantemplateversionid)
- [ApplicationTimelineId](#applicationtimelineid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AcademicTermId](#kq_academictermid)
- [KQ_ActionPlanTemplateVersionId](#kq_actionplantemplateversionid)
- [KQ_ApplicationTimelineId](#kq_applicationtimelineid)
- [KQ_Id](#kq_id)
- [KQ_LearningProgramId](#kq_learningprogramid)
- [KQ_LearningProgramPlanId](#kq_learningprogramplanid)
- [LearningProgramId](#learningprogramid)
- [LearningProgramPlanId](#learningprogramplanid)
- [Name](#name)
- [Status](#status)

### AcademicTermId

- **Field API Name:** `ssot__AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** The Academic Term for which the program is being offered.

### ActionPlanTemplateVersionId

- **Field API Name:** `ssot__ActionPlanTemplateVersionId__c`
- **Data Type:** TEXT
- **Description:** The Action Plan Template Version associated with the Program Term Application Timeline.

### ApplicationTimelineId

- **Field API Name:** `ssot__ApplicationTimelineId__c`
- **Data Type:** TEXT
- **Description:** The Application Timeline dates which govern admission to the program for this term.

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
- **Description:** Required. A unique, system-generated identifier for this ProgramTermApplicationTimeline record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AcademicTermId

- **Field API Name:** `KQ_AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermId

### KQ_ActionPlanTemplateVersionId

- **Field API Name:** `KQ_ActionPlanTemplateVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionPlanTemplateVersionId

### KQ_ApplicationTimelineId

- **Field API Name:** `KQ_ApplicationTimelineId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationTimelineId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearningProgramId

- **Field API Name:** `KQ_LearningProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningProgramId

### KQ_LearningProgramPlanId

- **Field API Name:** `KQ_LearningProgramPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningProgramPlanId

### LearningProgramId

- **Field API Name:** `ssot__LearningProgramId__c`
- **Data Type:** TEXT
- **Description:** The Learning Program which is accepting students for admission.

### LearningProgramPlanId

- **Field API Name:** `ssot__LearningProgramPlanId__c`
- **Data Type:** TEXT
- **Description:** The Learning Program Plan associated with the timeline.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Program Term Application Timeline.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the lifecycle status of the application timeline. Only Active timelines accept new applications. For example, Draft, Active, Closed, Archived, or Canceled.
