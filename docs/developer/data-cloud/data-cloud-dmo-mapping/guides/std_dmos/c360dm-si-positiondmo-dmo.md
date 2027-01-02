---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b42fd039f550447ea628447bb7d15dcb969f0b35a0623fe11ad24b512c90413
title: Position DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-positiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-positiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 413e61a72473eb2d247d0a09ffe11a10110e19ea8f6991ec1e4f16e6d7054254
products:
  - Data 360
---
# Position DMO

## Object Properties

**Object API Name:** `ssot__Position__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OccupationId** has a FOREIGNKEY relationship with the [Occupation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-occupationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CodeText](#codetext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsInternalApprovalRequired](#isinternalapprovalrequired)
- [KQ_Id](#kq_id)
- [KQ_OccupationId](#kq_occupationid)
- [Name](#name)
- [OccupationId](#occupationid)
- [PositionScheduleType](#positionscheduletype)
- [PositionSensitivity](#positionsensitivity)
- [PositionStatus](#positionstatus)
- [PositionType](#positiontype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CodeText

- **Field API Name:** `ssot__CodeText__c`
- **Data Type:** TEXT
- **Description:** The code for the position.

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
- **Description:** The description of the position.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Position record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsInternalApprovalRequired

- **Field API Name:** `IsInternalApprovalRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is internal approval required (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OccupationId

- **Field API Name:** `KQ_OccupationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OccupationId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the position.

### OccupationId

- **Field API Name:** `ssot__OccupationId__c`
- **Data Type:** TEXT
- **Description:** The occupation associated with the position.

### PositionScheduleType

- **Field API Name:** `ssot__PositionScheduleType__c`
- **Data Type:** TEXT
- **Description:** The type of work schedule associated with the position. For example, part time or full time.

### PositionSensitivity

- **Field API Name:** `ssot__PositionSensitivity__c`
- **Data Type:** TEXT
- **Description:** The sensitivity of the position. Indicates the security clearance or background verification required for an individual in the position.

### PositionStatus

- **Field API Name:** `ssot__PositionStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the position. For example, Active, Inactive.

### PositionType

- **Field API Name:** `ssot__PositionType__c`
- **Data Type:** TEXT
- **Description:** The type of the position. For example, permanent or temporary.
