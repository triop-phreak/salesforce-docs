---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00370f71933bcbe72e7b98aa952cb0f5c9aa76ce57f5721a6b1f7f14f2a4bf58
title: Operating Hours Time Slot DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-operatinghourstimeslotdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-operatinghourstimeslotdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa31286b5c1b386c8defdecb0f161dc7f55b4298b26d1bef3594f98265893732
products:
  - Data 360
---
# Operating Hours Time Slot DMO

## Object Properties

**Object API Name:** `ssot__OperatingHoursTimeSlot__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OperatingHoursId** has a FOREIGNKEY relationship with the [Operating Hours DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-operatinghoursdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DayOfWeek](#dayofweek)
- [Description](#description)
- [EndTime](#endtime)
- [EndTimeText](#endtimetext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_OperatingHoursId](#kq_operatinghoursid)
- [Name](#name)
- [OperatingHoursId](#operatinghoursid)
- [OperatingHoursTimeSlotType](#operatinghourstimeslottype)
- [StartTime](#starttime)
- [StartTimeText](#starttimetext)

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

### DayOfWeek

- **Field API Name:** `ssot__DayOfWeek__c`
- **Data Type:** TEXT
- **Description:** The day of the week when the time slot takes place.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Operating Hours Time Slot.

### EndTime

- **Field API Name:** `ssot__EndTime__c`
- **Data Type:** DATETIME
- **Description:** Time when the slot ends.

### EndTimeText

- **Field API Name:** `ssot__EndTimeText__c`
- **Data Type:** TEXT
- **Description:** Time when the slot ends.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this OperatingHoursTimeSlot record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OperatingHoursId

- **Field API Name:** `KQ_OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OperatingHoursId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Operating Hours Time Slot.

### OperatingHoursId

- **Field API Name:** `ssot__OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** Refernce to the associated Operating Hours.

### OperatingHoursTimeSlotType

- **Field API Name:** `ssot__OperatingHoursTimeSlotType__c`
- **Data Type:** TEXT
- **Description:** Whether a time slot is either regular hours or extended/overtime hours.

### StartTime

- **Field API Name:** `ssot__StartTime__c`
- **Data Type:** DATETIME
- **Description:** Time when the slot starts.

### StartTimeText

- **Field API Name:** `ssot__StartTimeText__c`
- **Data Type:** TEXT
- **Description:** Time when the slot starts.
