---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7548b6b93426ae05306a1c830ac97d6893628dc19dae2ff29e3c96bef2ebf407
title: Sfdc Fld Svc Mobile Ux Error Event Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-sfdcfldsvcmobileuxerroreventlogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sfdcfldsvcmobileuxerroreventlogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd82644db20eea0787922996140d5f5ca81195b6f4474fa293b750af82764e0b
products:
  - Data 360
---
# Sfdc Fld Svc Mobile Ux Error Event Log DMO

This object captures error events that occur in the SFS Mobile App.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SfdcFldSvcMobileUxErrorEventLog_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **UserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AppVersionText](#appversiontext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceModelName](#devicemodelname)
- [ErrorName](#errorname)
- [EventDate](#eventdate)
- [EventTimestamp](#eventtimestamp)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_UserId](#kq_userid)
- [MessageText](#messagetext)
- [OrganizationId](#organizationid)
- [OsName](#osname)
- [OsVersionNumber](#osversionnumber)
- [SessionKey](#sessionkey)
- [TargetObjectType](#targetobjecttype)
- [UserId](#userid)
- [UserPayloadSchemaName](#userpayloadschemaname)

### AppVersionText

- **Field API Name:** `AppVersionText__c`
- **Data Type:** TEXT
- **Description:** The specific build or release version of the application currently installed.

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

### DeviceModelName

- **Field API Name:** `DeviceModelName__c`
- **Data Type:** TEXT
- **Description:** The hardware model of the mobile device.

### ErrorName

- **Field API Name:** `ErrorName__c`
- **Data Type:** TEXT
- **Description:** The technical name or classification of the exception or crash event.

### EventDate

- **Field API Name:** `EventDate__c`
- **Data Type:** DATEONLY
- **Description:** The date of the event, used primarily for partitioning and daily reporting.

### EventTimestamp

- **Field API Name:** `EventTimestamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time the user action or system event occurred on the device.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique system-created identifier for each specific log entry.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_UserId

- **Field API Name:** `KQ_UserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UserId

### MessageText

- **Field API Name:** `MessageText__c`
- **Data Type:** TEXT
- **Description:** A human-readable description that provides additional context about the event.

### OrganizationId

- **Field API Name:** `OrganizationId__c`
- **Data Type:** TEXT
- **Description:** Reference to the original system or stream that ingested the mobile log.

### OsName

- **Field API Name:** `OsName__c`
- **Data Type:** TEXT
- **Description:** The mobile operating system platform.

### OsVersionNumber

- **Field API Name:** `OsVersionNumber__c`
- **Data Type:** TEXT
- **Description:** The specific software version of the mobile operating system.

### SessionKey

- **Field API Name:** `SessionKey__c`
- **Data Type:** TEXT
- **Description:** A hashed identifier used to group individual events into a single continuous user session.

### TargetObjectType

- **Field API Name:** `TargetObjectType__c`
- **Data Type:** TEXT
- **Description:** The type of data object being manipulated or viewed during the process.

### UserId

- **Field API Name:** `UserId__c`
- **Data Type:** TEXT
- **Description:** Unique identifier of the individual user performing the action.

### UserPayloadSchemaName

- **Field API Name:** `UserPayloadSchemaName__c`
- **Data Type:** TEXT
- **Description:** The specific event type or schema definition.
