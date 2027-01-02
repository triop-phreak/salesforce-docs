---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fe866995d2f2834517cc5f49122f6673931b08af315bfd53a047c5aaafe3d51
title: Job Posting Searchable Field DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-jobpostingsearchablefielddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpostingsearchablefielddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc7f4d9224bbc45f844309b728abd35be0aa3633232b5aa0254d129fb280166a
products:
  - Data 360
---
# Job Posting Searchable Field DMO

## Object Properties

**Object API Name:** `ssot__JobPostingSearchableField__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OccupationId** has a FOREIGNKEY relationship with the [Occupation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-occupationdmo-dmo.md) `Id` field.
- **OccupationGroupId** has a FOREIGNKEY relationship with the [Occupation Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-occupationgroupdmo-dmo.md) `Id` field.
- **RecruitmentRequisitionId** has a FOREIGNKEY relationship with the [Recruitment Requisition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentrequisitiondmo-dmo.md) `Id` field.
- **RecruitmentPostingId** has a FOREIGNKEY relationship with the [Recruitment Posting DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentpostingdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DepartmentName](#departmentname)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JobPostingPayRange](#jobpostingpayrange)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [KQ_OccupationGroupId](#kq_occupationgroupid)
- [KQ_OccupationId](#kq_occupationid)
- [KQ_RecruitmentPostingId](#kq_recruitmentpostingid)
- [KQ_RecruitmentRequisitionId](#kq_recruitmentrequisitionid)
- [Latitude](#latitude)
- [LocationId](#locationid)
- [LocationName](#locationname)
- [Longitude](#longitude)
- [Name](#name)
- [OccupationGroupId](#occupationgroupid)
- [OccupationGroupName](#occupationgroupname)
- [OccupationId](#occupationid)
- [OccupationName](#occupationname)
- [PositionDescription](#positiondescription)
- [PositionSensitivity](#positionsensitivity)
- [PositionStatus](#positionstatus)
- [PositionTitleText](#positiontitletext)
- [PositionType](#positiontype)
- [RecruitmentPostingId](#recruitmentpostingid)
- [RecruitmentPostingName](#recruitmentpostingname)
- [RecruitmentRequisitionId](#recruitmentrequisitionid)
- [RequisitionIdentifier](#requisitionidentifier)
- [StartDate](#startdate)
- [UniqueKeyText](#uniquekeytext)
- [VacancyCount](#vacancycount)
- [WorkScheduleType](#workscheduletype)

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

### DepartmentName

- **Field API Name:** `ssot__DepartmentName__c`
- **Data Type:** TEXT
- **Description:** The name of the department that the job position is associated with.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the job position vacancies were removed from the portal.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this JobPostingSearchableField record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JobPostingPayRange

- **Field API Name:** `ssot__JobPostingPayRange__c`
- **Data Type:** TEXT
- **Description:** The pay range for the advertised job position.Example:Less than 25, 000, 25, 000 to 40, 000, 40, 000 to 70, 000, 70, 000 to 100, 000, Greater than 100, 000.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_OccupationGroupId

- **Field API Name:** `KQ_OccupationGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OccupationGroupId

### KQ_OccupationId

- **Field API Name:** `KQ_OccupationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OccupationId

### KQ_RecruitmentPostingId

- **Field API Name:** `KQ_RecruitmentPostingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecruitmentPostingId

### KQ_RecruitmentRequisitionId

- **Field API Name:** `KQ_RecruitmentRequisitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecruitmentRequisitionId

### Latitude

- **Field API Name:** `ssot__Latitude__c`
- **Data Type:** DOUBLE
- **Description:** Latitude of the location.

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The location of the advertised job position.

### LocationName

- **Field API Name:** `ssot__LocationName__c`
- **Data Type:** TEXT
- **Description:** The name of the advertised job position's location.

### Longitude

- **Field API Name:** `ssot__Longitude__c`
- **Data Type:** DOUBLE
- **Description:** Longitude of the location.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the job posting searchable field.

### OccupationGroupId

- **Field API Name:** `ssot__OccupationGroupId__c`
- **Data Type:** TEXT
- **Description:** The occupation group that the position is associated with.

### OccupationGroupName

- **Field API Name:** `ssot__OccupationGroupName__c`
- **Data Type:** TEXT
- **Description:** The name of the occupation group that the position is associated with.

### OccupationId

- **Field API Name:** `ssot__OccupationId__c`
- **Data Type:** TEXT
- **Description:** The occupation that the position is associated with.

### OccupationName

- **Field API Name:** `ssot__OccupationName__c`
- **Data Type:** TEXT
- **Description:** The name of the occupation that the position is associated with.

### PositionDescription

- **Field API Name:** `ssot__PositionDescription__c`
- **Data Type:** TEXT
- **Description:** The description of the advertised job position.

### PositionSensitivity

- **Field API Name:** `ssot__PositionSensitivity__c`
- **Data Type:** TEXT
- **Description:** The sensitivity of the position.

### PositionStatus

- **Field API Name:** `ssot__PositionStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the position associated with the advertised job position.

### PositionTitleText

- **Field API Name:** `ssot__PositionTitleText__c`
- **Data Type:** TEXT
- **Description:** The title of the advertised job position.

### PositionType

- **Field API Name:** `ssot__PositionType__c`
- **Data Type:** TEXT
- **Description:** The type of the position associated with the advertised job position.

### RecruitmentPostingId

- **Field API Name:** `ssot__RecruitmentPostingId__c`
- **Data Type:** TEXT
- **Description:** The recruitment posting that advertised the vacancies in the job position.

### RecruitmentPostingName

- **Field API Name:** `ssot__RecruitmentPostingName__c`
- **Data Type:** TEXT
- **Description:** The name of the recruitment posting that advertised the vacancies in the job position.

### RecruitmentRequisitionId

- **Field API Name:** `ssot__RecruitmentRequisitionId__c`
- **Data Type:** TEXT
- **Description:** The recruitment requisition associated with the recruitment posting.

### RequisitionIdentifier

- **Field API Name:** `ssot__RequisitionIdentifier__c`
- **Data Type:** TEXT
- **Description:** The name of the recruitment requisition associated with the job posting.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the job position vacancies were advertised on the portal.

### UniqueKeyText

- **Field API Name:** `ssot__UniqueKeyText__c`
- **Data Type:** TEXT
- **Description:** A unique key for the job posting searchable field record.

### VacancyCount

- **Field API Name:** `ssot__VacancyCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of vacancies in the advertised job position.

### WorkScheduleType

- **Field API Name:** `ssot__WorkScheduleType__c`
- **Data Type:** TEXT
- **Description:** The type of work schedule associated with the position  associated with the advertised job position. For example, part time or full time.
