---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c52ff071799568e1a505860bef1adc99b54419d31cf56fd41e58681eaf8c013
title: Job Position DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-jobpositiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37b3181c44096ad31331d35916f7b936508991344cae49aeade9de669a47c687
products:
  - Data 360
---
# Job Position DMO

## Object Properties

**Object API Name:** `ssot__JobPosition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ManagerId** has a FOREIGNKEY relationship with the [Employee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employeedmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **PositionId** has a FOREIGNKEY relationship with the [Position DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-positiondmo-dmo.md) `Id` field.
- **HeldByEmployeeId** has a FOREIGNKEY relationship with the [Employee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employeedmo-dmo.md) `Id` field.
- **VolunteerInitiativeId** has a FOREIGNKEY relationship with the [Volunteer Initiative DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-volunteerinitiativedmo-dmo.md) `Id` field.


## Fields

- [BusinessUnitId](#businessunitid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CodeText](#codetext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [HeldByEmployeeId](#heldbyemployeeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JobPositionStatus](#jobpositionstatus)
- [KQ_HeldByEmployeeId](#kq_heldbyemployeeid)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [KQ_ManagerId](#kq_managerid)
- [KQ_PositionId](#kq_positionid)
- [KQ_VolunteerInitiativeId](#kq_volunteerinitiativeid)
- [LocationId](#locationid)
- [ManagerId](#managerid)
- [Name](#name)
- [PositionId](#positionid)
- [StartDate](#startdate)
- [TitleText](#titletext)
- [VolunteerInitiativeId](#volunteerinitiativeid)

### BusinessUnitId

- **Field API Name:** `ssot__BusinessUnitId__c`
- **Data Type:** TEXT
- **Description:** The organization associated with the job position.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CodeText

- **Field API Name:** `ssot__CodeText__c`
- **Data Type:** TEXT
- **Description:** The code for the job position.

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
- **Description:** The description of the job position.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the job position.

### HeldByEmployeeId

- **Field API Name:** `ssot__HeldByEmployeeId__c`
- **Data Type:** TEXT
- **Description:** The employee who holds this position.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this JobPosition record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JobPositionStatus

- **Field API Name:** `ssot__JobPositionStatus__c`
- **Data Type:** TEXT
- **Description:** The state of the Job Position. Values may include Vacant, Open, and Filled.

### KQ_HeldByEmployeeId

- **Field API Name:** `KQ_HeldByEmployeeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HeldByEmployeeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_ManagerId

- **Field API Name:** `KQ_ManagerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagerId

### KQ_PositionId

- **Field API Name:** `KQ_PositionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PositionId

### KQ_VolunteerInitiativeId

- **Field API Name:** `KQ_VolunteerInitiativeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VolunteerInitiativeId

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The order-level adjustment amount. If the adjustment is distributed, then a portion of this amount also exists in Fulfillment Order Product Price Adjustment, for each Fulfillment Order Product.

### ManagerId

- **Field API Name:** `ssot__ManagerId__c`
- **Data Type:** TEXT
- **Description:** The manager for the job position.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the job position.

### PositionId

- **Field API Name:** `ssot__PositionId__c`
- **Data Type:** TEXT
- **Description:** The position associated with the job position.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the job position.

### TitleText

- **Field API Name:** `ssot__TitleText__c`
- **Data Type:** TEXT
- **Description:** The title of the job position.

### VolunteerInitiativeId

- **Field API Name:** `VolunteerInitiativeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
