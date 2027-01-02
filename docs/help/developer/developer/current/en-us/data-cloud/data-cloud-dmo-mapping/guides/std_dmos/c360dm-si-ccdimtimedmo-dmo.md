---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0495fc5e56ce2f312ccf81abae44a307b9f005540a9768cb8569b1d671ef31d
title: Cc Dim Time DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccdimtimedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimtimedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d1de8a37695a4abc7beb822ad19b5ab021cc4a05b7355f85946729a82fa3127
products:
  - Data 360
---
# Cc Dim Time DMO

This DMO contains various attributes related to time, providing detailed temporal information within a day. Each record represents a minute of a clock.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcDimTime_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClockHourOfDay](#clockhourofday)
- [ClockHourOfHalfDay](#clockhourofhalfday)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HalfDayOfDay](#halfdayofday)
- [HalfDayOfDayDisplayName](#halfdayofdaydisplayname)
- [HourOfDay](#hourofday)
- [HourOfHalfDay](#hourofhalfday)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MinuteOfDay](#minuteofday)
- [MinuteOfHour](#minuteofhour)
- [TimeDisplayName12hr](#timedisplayname12hr)
- [TimeDisplayName24hr](#timedisplayname24hr)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClockHourOfDay

- **Field API Name:** `ClockHourOfDay__c`
- **Data Type:** DOUBLE
- **Description:** Clock hour within the day (1-24).

### ClockHourOfHalfDay

- **Field API Name:** `ClockHourOfHalfDay__c`
- **Data Type:** DOUBLE
- **Description:** Clock hour within the half-day (1-12).

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HalfDayOfDay

- **Field API Name:** `HalfDayOfDay__c`
- **Data Type:** DOUBLE
- **Description:** Indicator for AM/PM (for example, 0 for AM, 1 for PM).

### HalfDayOfDayDisplayName

- **Field API Name:** `HalfDayOfDayDisplayName__c`
- **Data Type:** TEXT
- **Description:** Display name for half-day (for example, "AM", "PM").

### HourOfDay

- **Field API Name:** `HourOfDay__c`
- **Data Type:** DOUBLE
- **Description:** Hour number within the day (0-23, 24-hour format).

### HourOfHalfDay

- **Field API Name:** `HourOfHalfDay__c`
- **Data Type:** DOUBLE
- **Description:** Hour number within the half-day (1-12).

### Id

- **Field API Name:** `Id__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a specific time.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MinuteOfDay

- **Field API Name:** `MinuteOfDay__c`
- **Data Type:** DOUBLE
- **Description:** Minute number within the day (0-1439).

### MinuteOfHour

- **Field API Name:** `MinuteOfHour__c`
- **Data Type:** DOUBLE
- **Description:** Minute number within the hour (0-59).

### TimeDisplayName12hr

- **Field API Name:** `TimeDisplayName12hr__c`
- **Data Type:** TEXT
- **Description:** User-friendly display name for time in 12-hour format (for example, "11:22 PM").

### TimeDisplayName24hr

- **Field API Name:** `TimeDisplayName24hr__c`
- **Data Type:** TEXT
- **Description:** User-friendly display name for time in 24-hour format (for example, "14:30").
