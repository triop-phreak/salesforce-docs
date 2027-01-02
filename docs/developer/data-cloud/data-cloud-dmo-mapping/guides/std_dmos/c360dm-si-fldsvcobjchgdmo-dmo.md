---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e22545373fdcae071e8df7fd8d08e4762522520c78bed1289fdd80a504d954c
title: Fld Svc Obj Chg DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fldsvcobjchgdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fldsvcobjchgdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4443d95e28b1aac4247f76d2a684fd74d6ed95c430b7da11214423f56f17442a
products:
  - Data 360
---
# Fld Svc Obj Chg DMO

Represents a change to an object (entity) instance

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `FldSvcObjChg_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **UserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ServiceAppointmentId** has a FOREIGNKEY relationship with the [Service Appointment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceappointmentdmo-dmo.md) `Id` field.
- **OriginalServiceAppointmentId** has a FOREIGNKEY relationship with the [Service Appointment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceappointmentdmo-dmo.md) `Id` field.


## Fields

- [ActivityDateTime](#activitydatetime)
- [ActivityDetailsText](#activitydetailstext)
- [ActivityType](#activitytype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsPrimary](#isprimary)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_OriginalServiceAppointmentId](#kq_originalserviceappointmentid)
- [KQ_ServiceAppointmentId](#kq_serviceappointmentid)
- [KQ_UserId](#kq_userid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [OriginalServiceAppointmentId](#originalserviceappointmentid)
- [ServiceAppointmentId](#serviceappointmentid)
- [SystemModstamp](#systemmodstamp)
- [TimeZone](#timezone)
- [TransactionId](#transactionid)
- [UserId](#userid)

### ActivityDateTime

- **Field API Name:** `ActivityDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the activity date time.

### ActivityDetailsText

- **Field API Name:** `ActivityDetailsText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the activity details text.

### ActivityType

- **Field API Name:** `ActivityType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the activity type.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsPrimary

- **Field API Name:** `IsPrimary__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is primary (true) or not (false).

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

### KQ_OriginalServiceAppointmentId

- **Field API Name:** `KQ_OriginalServiceAppointmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OriginalServiceAppointmentId

### KQ_ServiceAppointmentId

- **Field API Name:** `KQ_ServiceAppointmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ServiceAppointmentId

### KQ_UserId

- **Field API Name:** `KQ_UserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UserId

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### OriginalServiceAppointmentId

- **Field API Name:** `OriginalServiceAppointmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ServiceAppointmentId

- **Field API Name:** `ServiceAppointmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SystemModstamp

- **Field API Name:** `SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last system modification.

### TimeZone

- **Field API Name:** `TimeZone__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the time zone.

### TransactionId

- **Field API Name:** `TransactionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### UserId

- **Field API Name:** `UserId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
