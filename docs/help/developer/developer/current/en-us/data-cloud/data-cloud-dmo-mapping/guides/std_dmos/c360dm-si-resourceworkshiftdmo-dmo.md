---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 037e591bbccdfc920f3159d569efa9927007cedef1177552f9b0ba1606d3fee6
title: Resource Work Shift DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-resourceworkshiftdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-resourceworkshiftdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50ff20a4d64774dace73c414e3e96ea8e23370558869d8daba9a42641c10139d
products:
  - Data 360
---
# Resource Work Shift DMO

## Object Properties

**Object API Name:** `ssot__ResourceWorkShift__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **WorkTypeId** has a FOREIGNKEY relationship with the [Work Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-worktypedmo-dmo.md) `Id` field.
- **WorkResourceId** has a FOREIGNKEY relationship with the [Work Resource DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workresourcedmo-dmo.md) `Id` field.
- **ServiceTerritoryId** has a FOREIGNKEY relationship with the [Service Territory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceterritorydmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsHolidayShift](#isholidayshift)
- [IsNonStandardShift](#isnonstandardshift)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ServiceTerritoryId](#kq_serviceterritoryid)
- [KQ_WorkResourceId](#kq_workresourceid)
- [KQ_WorkTypeId](#kq_worktypeid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [ServiceTerritoryId](#serviceterritoryid)
- [ShiftIdentifier](#shiftidentifier)
- [ShiftStatus](#shiftstatus)
- [ShiftStatusCategory](#shiftstatuscategory)
- [ShiftTimeSlotType](#shifttimeslottype)
- [StartDateTime](#startdatetime)
- [WorkResourceId](#workresourceid)
- [WorkTypeId](#worktypeid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** End Date and Time of the shift.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this ResourceWorkShift record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsHolidayShift

- **Field API Name:** `ssot__IsHolidayShift__c`
- **Data Type:** TEXT
- **Description:** Whether this shift is during a holiday.

### IsNonStandardShift

- **Field API Name:** `ssot__IsNonStandardShift__c`
- **Data Type:** TEXT
- **Description:** Whether this shift is non-standard For example, night shift.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ServiceTerritoryId

- **Field API Name:** `KQ_ServiceTerritoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceTerritoryId

### KQ_WorkResourceId

- **Field API Name:** `KQ_WorkResourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WorkResourceId

### KQ_WorkTypeId

- **Field API Name:** `KQ_WorkTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WorkTypeId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** Reference to the owner of the record it can be a User, UserGroup.

### OwnerObject

- **Field API Name:** `ssot__OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Indicates the Owner object name. For example, User, UserGroup.

### ServiceTerritoryId

- **Field API Name:** `ssot__ServiceTerritoryId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Service Territory of the shift.

### ShiftIdentifier

- **Field API Name:** `ssot__ShiftIdentifier__c`
- **Data Type:** TEXT
- **Description:** Identifier key of the Shift.

### ShiftStatus

- **Field API Name:** `ssot__ShiftStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the shift. For example, Tentative, Published, Confirmed.

### ShiftStatusCategory

- **Field API Name:** `ssot__ShiftStatusCategory__c`
- **Data Type:** TEXT
- **Description:** The status of the shift. For example, Tentative, Published, Confirmed.

### ShiftTimeSlotType

- **Field API Name:** `ssot__ShiftTimeSlotType__c`
- **Data Type:** TEXT
- **Description:** The time slot type of the shift. For example, Regular, Extended.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Start Date and Time of the shift.

### WorkResourceId

- **Field API Name:** `ssot__WorkResourceId__c`
- **Data Type:** TEXT
- **Description:** Reference to the work resource associated with the shift.

### WorkTypeId

- **Field API Name:** `ssot__WorkTypeId__c`
- **Data Type:** TEXT
- **Description:** Details about the type of work to be performed.
