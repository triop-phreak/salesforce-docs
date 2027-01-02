---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6c625ea367b1e270f2a57e6fc1541e5a6e2b3f738d82204295ddb43349dab03
title: Code Set DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-codesetdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fa1f596e28e31671f956c0c37167a356b3a7269a6b2cb7cf947cd8100c2c522
products:
  - Data 360
---
# Code Set DMO

## Object Properties

**Object API Name:** `ssot__CodeSet__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Code](#code)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisplayOrderNumber](#displayordernumber)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsCountedTowardAbsence](#iscountedtowardabsence)
- [IsCountedTowardAtndRate](#iscountedtowardatndrate)
- [IsCountedTowardTardy](#iscountedtowardtardy)
- [IsCustomCode](#iscustomcode)
- [IsEarlyDeparture](#isearlydeparture)
- [IsExcusedAbsence](#isexcusedabsence)
- [IsPrimary](#isprimary)
- [IsRemote](#isremote)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ScopeType](#scopetype)
- [Type](#type)
- [UniqueKey](#uniquekey)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Code

- **Field API Name:** `ssot__Code__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that's represented by this code set.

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
- **Description:** Additional information associated with the code set.

### DisplayOrderNumber

- **Field API Name:** `DisplayOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** The display order number for this code set entry.

### EffectiveEndDate

- **Field API Name:** `ssot__EffectiveEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the effective end date.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the effective start date.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CodeSet record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Whether the code set is an active code set.

### IsCountedTowardAbsence

- **Field API Name:** `IsCountedTowardAbsence__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this code set entry counts toward absence totals.

### IsCountedTowardAtndRate

- **Field API Name:** `IsCountedTowardAtndRate__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this code set entry is counted toward the attendance rate.

### IsCountedTowardTardy

- **Field API Name:** `IsCountedTowardTardy__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this code set entry counts toward tardy totals.

### IsCustomCode

- **Field API Name:** `ssot__IsCustomCode__c`
- **Data Type:** TEXT
- **Description:** Whether the code set is defined by a specific organization, as opposed to recognized across the industry.

### IsEarlyDeparture

- **Field API Name:** `IsEarlyDeparture__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this code set entry represents an early departure.

### IsExcusedAbsence

- **Field API Name:** `IsExcusedAbsence__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the absence associated with this code set is excused.

### IsPrimary

- **Field API Name:** `ssot__IsPrimary__c`
- **Data Type:** TEXT
- **Description:** Whether the code set is the primary code set for the concept. That is, it was selected manually by a user instead of being selected by an automated process.

### IsRemote

- **Field API Name:** `IsRemote__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this code set entry applies to remote attendance.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The textual representation of the meaning of the code.

### ScopeType

- **Field API Name:** `ScopeType__c`
- **Data Type:** TEXT
- **Description:** The scope type for this code set entry.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of the code set. For example, Fault Code, Labor Code.

### UniqueKey

- **Field API Name:** `ssot__UniqueKey__c`
- **Data Type:** TEXT
- **Description:** Represents a unique key that identifies the concept represented by code sets across different systems and versions.
