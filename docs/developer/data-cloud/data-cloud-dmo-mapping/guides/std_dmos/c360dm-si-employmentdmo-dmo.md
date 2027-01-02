---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e963afeb8248fbb375495d9e92dfb6994007856793591bbdccf3b84f8dca14a
title: Employment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-employmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 589a21b14b90e75c740bf8de690a939cf058f122f3b6af3ce805a31c376c820f
products:
  - Data 360
---
# Employment DMO

## Object Properties

**Object API Name:** `ssot__Employment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EmployeeUserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **EmployeeId** has a FOREIGNKEY relationship with the [Employee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employeedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [EmployeeId](#employeeid)
- [EmployeeUserId](#employeeuserid)
- [EmploymentScheduleType](#employmentscheduletype)
- [EmploymentStatus](#employmentstatus)
- [EmploymentType](#employmenttype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EmployeeId](#kq_employeeid)
- [KQ_EmployeeUserId](#kq_employeeuserid)
- [KQ_Id](#kq_id)
- [Name](#name)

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

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the employment is effective.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the employment is no longer effective.

### EmployeeId

- **Field API Name:** `ssot__EmployeeId__c`
- **Data Type:** TEXT
- **Description:** The employee associated with the employment.

### EmployeeUserId

- **Field API Name:** `ssot__EmployeeUserId__c`
- **Data Type:** TEXT
- **Description:** The employee's user record.

### EmploymentScheduleType

- **Field API Name:** `ssot__EmploymentScheduleType__c`
- **Data Type:** TEXT
- **Description:** The type of work schedule associated with the employment. For example, part time or full time.

### EmploymentStatus

- **Field API Name:** `ssot__EmploymentStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the employment. For example, Active, Resigned, Terminated.

### EmploymentType

- **Field API Name:** `ssot__EmploymentType__c`
- **Data Type:** TEXT
- **Description:** The type of the employment. For example, Contractors, Civilian Employee, Military Employee.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Employment record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EmployeeId

- **Field API Name:** `KQ_EmployeeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmployeeId

### KQ_EmployeeUserId

- **Field API Name:** `KQ_EmployeeUserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmployeeUserId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the employment.
