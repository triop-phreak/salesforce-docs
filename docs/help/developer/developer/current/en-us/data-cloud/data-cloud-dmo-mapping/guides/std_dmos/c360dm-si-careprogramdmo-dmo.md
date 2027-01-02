---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2674d4fd2c2a249f29677ccaacd6a7900c2bf0d50c6da991ba0c79695fb3c456
title: Care Program DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careprogramdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 141fd684130d2b2361bff51134f1a1a31c8623fe5272b28a96aeba4394e3f006
products:
  - Data 360
---
# Care Program DMO

## Object Properties

**Object API Name:** `ssot__CareProgram__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SponsorId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **EnrollmentDurationUomId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ParentProgramId** has a FOREIGNKEY relationship with the [Care Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramdmo-dmo.md) `Id` field.


## Fields

- [ActiveSiteCount](#activesitecount)
- [AnnounceDate](#announcedate)
- [BudgetAmount](#budgetamount)
- [CancelDate](#canceldate)
- [CareProgramStatus](#careprogramstatus)
- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrentEnrolleeCount](#currentenrolleecount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [EnrollmentDurationUomId](#enrollmentdurationuomid)
- [EnrollmentRate](#enrollmentrate)
- [ExtensionEndDate](#extensionenddate)
- [FirstSiteActivatedDate](#firstsiteactivateddate)
- [FirstSiteClosedOutDate](#firstsiteclosedoutdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EnrollmentDurationUomId](#kq_enrollmentdurationuomid)
- [KQ_Id](#kq_id)
- [KQ_ParentProgramId](#kq_parentprogramid)
- [KQ_SponsorId](#kq_sponsorid)
- [LastSiteActivatedDate](#lastsiteactivateddate)
- [LastSiteClosedOutDate](#lastsiteclosedoutdate)
- [ModificationEndDate](#modificationenddate)
- [Name](#name)
- [ParentProgramId](#parentprogramid)
- [PreCycleStartDate](#precyclestartdate)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemModifiedDateTime](#sourcesystemmodifieddatetime)
- [SourceSystemName](#sourcesystemname)
- [SponsorId](#sponsorid)
- [StartDate](#startdate)
- [TargetEnrolleeCount](#targetenrolleecount)
- [TargetEnrollmentDurationNumber](#targetenrollmentdurationnumber)
- [TargetSiteCount](#targetsitecount)

### ActiveSiteCount

- **Field API Name:** `ssot__ActiveSiteCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of active sites for conducting the research study.

### AnnounceDate

- **Field API Name:** `ssot__AnnounceDate__c`
- **Data Type:** DATEONLY
- **Description:** Date when the program is available to users.

### BudgetAmount

- **Field API Name:** `ssot__BudgetAmount__c`
- **Data Type:** DOUBLE
- **Description:** Approved budget for the care program.

### CancelDate

- **Field API Name:** `ssot__CancelDate__c`
- **Data Type:** DATEONLY
- **Description:** Date when the provider engagement compliance program is cancelled.

### CareProgramStatus

- **Field API Name:** `ssot__CareProgramStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the program.

### Category

- **Field API Name:** `ssot__Category__c`
- **Data Type:** TEXT
- **Description:** The category of the care program. For example, Advanced Therapy, Research Study Program.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrentEnrolleeCount

- **Field API Name:** `ssot__CurrentEnrolleeCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of enrollees who have joined in the care program till date.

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
- **Description:** Short description explaining the program.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the program ends.

### EnrollmentDurationUomId

- **Field API Name:** `ssot__EnrollmentDurationUomId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the participant enrollment duration.

### EnrollmentRate

- **Field API Name:** `ssot__EnrollmentRate__c`
- **Data Type:** DOUBLE
- **Description:** The rate of the participant enrollment at the site. This is calculated by dividing the target enrollment count by the target enrollment duration and the number of planned sites.

### ExtensionEndDate

- **Field API Name:** `ssot__ExtensionEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Date until which last provider engagement compliance cycle is extended.

### FirstSiteActivatedDate

- **Field API Name:** `ssot__FirstSiteActivatedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the first site is activated for conducting research studies.

### FirstSiteClosedOutDate

- **Field API Name:** `ssot__FirstSiteClosedOutDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the first site is closed out.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareProgram record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EnrollmentDurationUomId

- **Field API Name:** `KQ_EnrollmentDurationUomId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EnrollmentDurationUomId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentProgramId

- **Field API Name:** `KQ_ParentProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentProgramId

### KQ_SponsorId

- **Field API Name:** `KQ_SponsorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SponsorId

### LastSiteActivatedDate

- **Field API Name:** `ssot__LastSiteActivatedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the last site is activated for conducting research studies.

### LastSiteClosedOutDate

- **Field API Name:** `ssot__LastSiteClosedOutDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the last site is closed out.

### ModificationEndDate

- **Field API Name:** `ssot__ModificationEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Date until which user can edit provider engagement compliance program related activities.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the care program.

### ParentProgramId

- **Field API Name:** `ssot__ParentProgramId__c`
- **Data Type:** TEXT
- **Description:** Name of the program that this program is part of, if any.

### PreCycleStartDate

- **Field API Name:** `ssot__PreCycleStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Date when the provider engagement compliance pre cycle starts.

### SourceSystemIdentifier

- **Field API Name:** `ssot__SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** Record Id of the system from which the request was sourced.

### SourceSystemModifiedDateTime

- **Field API Name:** `ssot__SourceSystemModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Timestamp of the most recent update from the source system.

### SourceSystemName

- **Field API Name:** `ssot__SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** System from which this request was sourced.

### SponsorId

- **Field API Name:** `ssot__SponsorId__c`
- **Data Type:** TEXT
- **Description:** Name of the third-party program sponsor.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the program begins.

### TargetEnrolleeCount

- **Field API Name:** `ssot__TargetEnrolleeCount__c`
- **Data Type:** DOUBLE
- **Description:** The target enrollee count of the care program.

### TargetEnrollmentDurationNumber

- **Field API Name:** `ssot__TargetEnrollmentDurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The duration in which the enrollment for the targeted number of participants must be completed.

### TargetSiteCount

- **Field API Name:** `ssot__TargetSiteCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of sites planned for conducting the research study.
