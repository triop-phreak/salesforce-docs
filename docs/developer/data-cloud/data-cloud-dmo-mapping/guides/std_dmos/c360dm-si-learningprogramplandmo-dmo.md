---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7acd9ac4cfa0450dc90664fc57f6812a3cf8321faf617178a7c3ee12e515daf1
title: Learning Program Plan DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learningprogramplandmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramplandmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8c64884b6cdeffd336022bb5beb4e9d2eba6a1dcad03bbc9be59f3bb00679e3
products:
  - Data 360
---
# Learning Program Plan DMO

## Object Properties

**Object API Name:** `ssot__LearningProgramPlan__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProviderId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **LearningProgramId** has a FOREIGNKEY relationship with the [Learning Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramdmo-dmo.md) `Id` field.


## Fields

- [ActiveFromDate](#activefromdate)
- [ActiveToDate](#activetodate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DraftPlanContent](#draftplancontent)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [KQ_LearningProgramId](#kq_learningprogramid)
- [KQ_ProviderId](#kq_providerid)
- [LearningProgramId](#learningprogramid)
- [MinimumProgramGradePointAvgNumber](#minimumprogramgradepointavgnumber)
- [Name](#name)
- [ProviderId](#providerid)
- [VersionNumber](#versionnumber)

### ActiveFromDate

- **Field API Name:** `ssot__ActiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the Learning Program Plan became active.

### ActiveToDate

- **Field API Name:** `ssot__ActiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the Learning Program Plan became inactive.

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
- **Description:** Description of a Learning Program Plan.

### DraftPlanContent

- **Field API Name:** `ssot__DraftPlanContent__c`
- **Data Type:** TEXT
- **Description:** Stores the draft content of the Learning Program Plan before it is published. Used by the Learning Program Plan Builder.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LearningProgramPlan record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Specifies that Learning Program Plan is active.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearningProgramId

- **Field API Name:** `KQ_LearningProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningProgramId

### KQ_ProviderId

- **Field API Name:** `KQ_ProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderId

### LearningProgramId

- **Field API Name:** `ssot__LearningProgramId__c`
- **Data Type:** TEXT
- **Description:** Parent of a Learning Program Plan.

### MinimumProgramGradePointAvgNumber

- **Field API Name:** `ssot__MinimumProgramGradePointAvgNumber__c`
- **Data Type:** DOUBLE
- **Description:** The minimum cumulative GPA that's required to complete the program.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Learning Program Plan.

### ProviderId

- **Field API Name:** `ssot__ProviderId__c`
- **Data Type:** TEXT
- **Description:** The Account of the institution that provides the Learning Program Plan.

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** DOUBLE
- **Description:** Version of the Learning Program Plan.
