---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d541938a312fa89448e6f564d5362a94772a62d141566ebcf0d4cf00955b93e
title: Attendance Policy Source Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-attendancepolicysourcetypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attendancepolicysourcetypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8859b5fd73444e02d1d1d7db81347d721051f8040ba519e706a12fe4bdab55d9
products:
  - Data 360
---
# Attendance Policy Source Type DMO

Represents a junction between an Attendance Policy and an Attendance Source Type, defining the priority and behavior of each source for a given policy.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AttendancePolicySourceType_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AttendancePolicyId** has a FOREIGNKEY relationship with the [Attendance Policy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attendancepolicydmo-dmo.md) `Id` field.
- **AttendanceSourceTypeId** has a FOREIGNKEY relationship with the [Attendance Source Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attendancesourcetypedmo-dmo.md) `Id` field.


## Fields

- [AtndPlcySrcTypeName](#atndplcysrctypename)
- [AttendancePolicyId](#attendancepolicyid)
- [AttendanceSourceTypeId](#attendancesourcetypeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsAutoResolveAllowed](#isautoresolveallowed)
- [KQ_AttendancePolicyId](#kq_attendancepolicyid)
- [KQ_AttendanceSourceTypeId](#kq_attendancesourcetypeid)
- [KQ_Id](#kq_id)
- [PriorityNumber](#prioritynumber)

### AtndPlcySrcTypeName

- **Field API Name:** `AtndPlcySrcTypeName__c`
- **Data Type:** TEXT
- **Description:** The name of the Attendance Policy Source Type.

### AttendancePolicyId

- **Field API Name:** `AttendancePolicyId__c`
- **Data Type:** TEXT
- **Description:** The attendance policy that's related to the attendance policy source type.

### AttendanceSourceTypeId

- **Field API Name:** `AttendanceSourceTypeId__c`
- **Data Type:** TEXT
- **Description:** The attendance source type that the attendance policy prioritizes.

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

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The description of the attendance policy source type.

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
- **Description:** Indicates whether the attendance policy source type is active (true) or not (false).

### IsAutoResolveAllowed

- **Field API Name:** `IsAutoResolveAllowed__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the attendance policy allows the attendance source type to mark an attendance entry as resolved automatically (true) or not (false).

### KQ_AttendancePolicyId

- **Field API Name:** `KQ_AttendancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AttendancePolicyId

### KQ_AttendanceSourceTypeId

- **Field API Name:** `KQ_AttendanceSourceTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AttendanceSourceTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PriorityNumber

- **Field API Name:** `PriorityNumber__c`
- **Data Type:** DOUBLE
- **Description:** The priority order of the attendance source type within the attendance policy.
