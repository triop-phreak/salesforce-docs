---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b00e683f5bf717d42f6b248ad2ec689602bba1cd81cc59017850f75a2a0be695
title: Attendance Source Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-attendancesourcetypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attendancesourcetypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad21d4231b622254dbd912fd8493e88aee66fe2d86da96fb776891a3f362eb23
products:
  - Data 360
---
# Attendance Source Type DMO

Represents a type of attendance data source used to classify where attendance data originates.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AttendanceSourceType_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.


## Fields

- [AttendanceSourceTypeName](#attendancesourcetypename)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CodeId](#codeid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_CodeId](#kq_codeid)
- [KQ_Id](#kq_id)

### AttendanceSourceTypeName

- **Field API Name:** `AttendanceSourceTypeName__c`
- **Data Type:** TEXT
- **Description:** The name of the Attendance Source Type.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CodeId

- **Field API Name:** `CodeId__c`
- **Data Type:** TEXT
- **Description:** The code set that's related to the attendance source type.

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
- **Description:** The description of the attendance source type.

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
- **Description:** Indicates whether the attendance source type is active (true) or not (false).

### KQ_CodeId

- **Field API Name:** `KQ_CodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
