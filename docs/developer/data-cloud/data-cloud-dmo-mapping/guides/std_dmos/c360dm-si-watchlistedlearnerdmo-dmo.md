---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 664136232cb6eca3d5ae6f56cd51cc523254e00739b074ddf0f0054f748aa964
title: Watchlisted Learner DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-watchlistedlearnerdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-watchlistedlearnerdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62f69972882b2bf1d9660accbcbf4449e026b89ce4ef1590f10641fd17df9f66
products:
  - Data 360
---
# Watchlisted Learner DMO

Represents information for a learner that needs to be monitored for support.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `WatchlistedLearner_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ProgramEnrollmentId** has a FOREIGNKEY relationship with the [Program Enrollment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programenrollmentdmo-dmo.md) `Id` field.
- **CarePlanId** has a FOREIGNKEY relationship with the [Care Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandmo-dmo.md) `Id` field.


## Fields

- [CarePlanId](#careplanid)
- [CaseId](#caseid)
- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsEscalated](#isescalated)
- [KQ_CarePlanId](#kq_careplanid)
- [KQ_CaseId](#kq_caseid)
- [KQ_Id](#kq_id)
- [KQ_ProgramEnrollmentId](#kq_programenrollmentid)
- [ProgramEnrollmentId](#programenrollmentid)
- [Reason](#reason)
- [ReasonDescription](#reasondescription)
- [StartDate](#startdate)
- [Status](#status)
- [WatchlistedLearnerName](#watchlistedlearnername)

### CarePlanId

- **Field API Name:** `CarePlanId__c`
- **Data Type:** TEXT
- **Description:** The Care Plan associated with the Watchlisted Learner that's used to improve the student's performance

### CaseId

- **Field API Name:** `CaseId__c`
- **Data Type:** TEXT
- **Description:** The student's Case record associated with the Watchlisted Learner.

### Category

- **Field API Name:** `Category__c`
- **Data Type:** TEXT
- **Description:** Specifies the category of the Watchlisted Learner.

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

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the student was removed as a Watchlisted Learner.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the Watchlisted Learner is active (true) or not (false).

### IsEscalated

- **Field API Name:** `IsEscalated__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the Watchlisted Learner is escalated (true) or not (false).

### KQ_CarePlanId

- **Field API Name:** `KQ_CarePlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CarePlanId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProgramEnrollmentId

- **Field API Name:** `KQ_ProgramEnrollmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramEnrollmentId

### ProgramEnrollmentId

- **Field API Name:** `ProgramEnrollmentId__c`
- **Data Type:** TEXT
- **Description:** The student's Program Enrollment record associated with the Watchlisted Learner.

### Reason

- **Field API Name:** `Reason__c`
- **Data Type:** TEXT
- **Description:** Specifies the reason for adding the student as a Watchlisted Learner.

### ReasonDescription

- **Field API Name:** `ReasonDescription__c`
- **Data Type:** TEXT
- **Description:** Descriptive context for adding the student as a Watchlisted Learner.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the student was added as a Watchlisted Learner.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of the student's performance after being added as a Watchlisted Learner.

### WatchlistedLearnerName

- **Field API Name:** `WatchlistedLearnerName__c`
- **Data Type:** TEXT
- **Description:** The name of the Watchlisted Learner
