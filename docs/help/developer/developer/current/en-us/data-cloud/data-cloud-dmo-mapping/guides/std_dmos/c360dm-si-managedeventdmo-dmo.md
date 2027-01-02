---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9787ccf79e0c99994db8b79706b690b4684efd78cb06139f5d7124971020cf1d
title: Managed Event DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-managedeventdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc16a91f005cc22da865ab138f846a702825893bfc3653751cee4c651fa8a09d
products:
  - Data 360
---
# Managed Event DMO

## Object Properties

**Object API Name:** `ssot__ManagedEvent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ManagedEventTypeId** has a FOREIGNKEY relationship with the [Managed Event Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventtypedmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDateTime](#enddatetime)
- [EstimatedParticipantCount](#estimatedparticipantcount)
- [EventURL](#eventurl)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [KQ_ManagedEventTypeId](#kq_managedeventtypeid)
- [LocationId](#locationid)
- [ManagedEventMode](#managedeventmode)
- [ManagedEventNumber](#managedeventnumber)
- [ManagedEventStatus](#managedeventstatus)
- [ManagedEventTypeId](#managedeventtypeid)
- [Name](#name)
- [StartDateTime](#startdatetime)
- [UniqueEventNumber](#uniqueeventnumber)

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** This provides a detailed overview of the event's purpose, objectives, and key activities.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The EndDate of a Managed Event signifies the concluding date and time when the event wraps up.

### EstimatedParticipantCount

- **Field API Name:** `ssot__EstimatedParticipantCount__c`
- **Data Type:** DOUBLE
- **Description:** Estimated Participant Count field indicates the projected number of attendees.

### EventURL

- **Field API Name:** `ssot__EventURL__c`
- **Data Type:** TEXT
- **Description:** The URL field in a Managed Event provides a link to the event's official webpage or registration portal, serving as a centralized source of information.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ManagedEvent record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_ManagedEventTypeId

- **Field API Name:** `KQ_ManagedEventTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagedEventTypeId

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The Location field specifies the venue or platform where the Managed Event takes place.

### ManagedEventMode

- **Field API Name:** `ssot__ManagedEventMode__c`
- **Data Type:** TEXT
- **Description:** The Mode of a Managed Event refers to the format in which the event is conducted, such as In-Person,  Virtual,  or Hybrid.

### ManagedEventNumber

- **Field API Name:** `ssot__ManagedEventNumber__c`
- **Data Type:** TEXT
- **Description:** Unique Reference to Identify a Event.

### ManagedEventStatus

- **Field API Name:** `ssot__ManagedEventStatus__c`
- **Data Type:** TEXT
- **Description:** The Status of a Managed Event indicates the current operational state of the event, such as Scheduled,  Ongoing,  or Completed.

### ManagedEventTypeId

- **Field API Name:** `ssot__ManagedEventTypeId__c`
- **Data Type:** TEXT
- **Description:** A Managed Event Type categorizes managed event based on their specific purpose and format. Examples include conferences for large-scale networking and presentations,

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Event.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** This refers to the scheduled date and time when the event officially begins.

### UniqueEventNumber

- **Field API Name:** `ssot__UniqueEventNumber__c`
- **Data Type:** DOUBLE
- **Description:** Unique reference number to Identify the event.
