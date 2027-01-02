---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2a2db505b2d011138007833b938ac9b3200c4375589773b09ce0b2c1d1fea39
title: Activity Timing DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-activitytimingdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-activitytimingdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 660e9fc8d34e061da9c251984420ae5a5711096d0e97d5dfd35265ff3b81e923
products:
  - Data 360
---
# Activity Timing DMO

## Object Properties

**Object API Name:** `ssot__ActivityTiming__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TimingCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **RepetitionCycleUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **PeriodLengthUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ActivityDurationUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [ActivityCountPerRepetitionQuantity](#activitycountperrepetitionquantity)
- [ActivityDurationQuantity](#activitydurationquantity)
- [ActivityDurationUOMId](#activitydurationuomid)
- [ActivityTimeOffset](#activitytimeoffset)
- [ActivityTimeText](#activitytimetext)
- [ActivityTimingText](#activitytimingtext)
- [ActivityTimingUsageType](#activitytimingusagetype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CountInPeriodNumber](#countinperiodnumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ActivityDurationUOMId](#kq_activitydurationuomid)
- [KQ_Id](#kq_id)
- [KQ_PeriodLengthUOMId](#kq_periodlengthuomid)
- [KQ_RepetitionCycleUOMId](#kq_repetitioncycleuomid)
- [KQ_TimingCodeId](#kq_timingcodeid)
- [MaxActivityCountPerRepetitionQuantity](#maxactivitycountperrepetitionquantity)
- [MaxActivityDurationQuantity](#maxactivitydurationquantity)
- [MaxCountInPeriodNumber](#maxcountinperiodnumber)
- [MaxInPeriodCount](#maxinperiodcount)
- [MaxRepetitionCycleLengthNumber](#maxrepetitioncyclelengthnumber)
- [Name](#name)
- [PeriodEndDateTime](#periodenddatetime)
- [PeriodLengthLowerLimitNumber](#periodlengthlowerlimitnumber)
- [PeriodLengthNumber](#periodlengthnumber)
- [PeriodLengthUOMId](#periodlengthuomid)
- [PeriodLengthUpperLimitNumber](#periodlengthupperlimitnumber)
- [PeriodStartDateTime](#periodstartdatetime)
- [RepetitionCycleLengthNumber](#repetitioncyclelengthnumber)
- [RepetitionCycleUOMId](#repetitioncycleuomid)
- [TimingCodeId](#timingcodeid)
- [WeeklyActivityTimeId](#weeklyactivitytimeid)

### ActivityCountPerRepetitionQuantity

- **Field API Name:** `ssot__ActivityCountPerRepetitionQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of times the activity is performed.

### ActivityDurationQuantity

- **Field API Name:** `ssot__ActivityDurationQuantity__c`
- **Data Type:** DOUBLE
- **Description:** A number used with the duration for the unit of measure, for example, 3 repetitions.

### ActivityDurationUOMId

- **Field API Name:** `ssot__ActivityDurationUOMId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the duration of the activity, for example, minute or hour.

### ActivityTimeOffset

- **Field API Name:** `ssot__ActivityTimeOffset__c`
- **Data Type:** DOUBLE
- **Description:** The number of minutes before or after the reference point specified in ActivityTime when the activity is performed.

### ActivityTimeText

- **Field API Name:** `ssot__ActivityTimeText__c`
- **Data Type:** TEXT
- **Description:** A description of timing for a healthcare activity.

### ActivityTimingText

- **Field API Name:** `ssot__ActivityTimingText__c`
- **Data Type:** TEXT
- **Description:** A code used to describe the Activity Timing.

### ActivityTimingUsageType

- **Field API Name:** `ssot__ActivityTimingUsageType__c`
- **Data Type:** TEXT
- **Description:** The type of activity the timing information is used for.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CountInPeriodNumber

- **Field API Name:** `ssot__CountInPeriodNumber__c`
- **Data Type:** DOUBLE
- **Description:** The recommended number of times the activity is performed in the specified period.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for the ActivityTiming record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ActivityDurationUOMId

- **Field API Name:** `KQ_ActivityDurationUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActivityDurationUOMId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PeriodLengthUOMId

- **Field API Name:** `KQ_PeriodLengthUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PeriodLengthUOMId

### KQ_RepetitionCycleUOMId

- **Field API Name:** `KQ_RepetitionCycleUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RepetitionCycleUOMId

### KQ_TimingCodeId

- **Field API Name:** `KQ_TimingCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TimingCodeId

### MaxActivityCountPerRepetitionQuantity

- **Field API Name:** `ssot__MaxActivityCountPerRepetitionQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The maximum number of repetitions allowed.

### MaxActivityDurationQuantity

- **Field API Name:** `ssot__MaxActivityDurationQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The maximum length of time the activity is performed.

### MaxCountInPeriodNumber

- **Field API Name:** `ssot__MaxCountInPeriodNumber__c`
- **Data Type:** DOUBLE
- **Description:** The maximum number of times the activity is performed in the specified period.

### MaxInPeriodCount

- **Field API Name:** `ssot__MaxInPeriodCount__c`
- **Data Type:** DOUBLE
- **Description:** Within a given period, the maximum number of times the activity is performed.

### MaxRepetitionCycleLengthNumber

- **Field API Name:** `ssot__MaxRepetitionCycleLengthNumber__c`
- **Data Type:** DOUBLE
- **Description:** For a single repetition, the maximum amount of time to complete the activity.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the healthcare Activity Timing.

### PeriodEndDateTime

- **Field API Name:** `ssot__PeriodEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the activity period ends.

### PeriodLengthLowerLimitNumber

- **Field API Name:** `ssot__PeriodLengthLowerLimitNumber__c`
- **Data Type:** DOUBLE
- **Description:** The shortest period length to complete the activity.

### PeriodLengthNumber

- **Field API Name:** `ssot__PeriodLengthNumber__c`
- **Data Type:** DOUBLE
- **Description:** A numeric description of the period length. The description is based on the Period unit of measure.

### PeriodLengthUOMId

- **Field API Name:** `ssot__PeriodLengthUOMId__c`
- **Data Type:** TEXT
- **Description:** The length of time over which the activity is performed.

### PeriodLengthUpperLimitNumber

- **Field API Name:** `ssot__PeriodLengthUpperLimitNumber__c`
- **Data Type:** DOUBLE
- **Description:** The shortest period length to complete the activity.

### PeriodStartDateTime

- **Field API Name:** `ssot__PeriodStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the activity period starts.

### RepetitionCycleLengthNumber

- **Field API Name:** `ssot__RepetitionCycleLengthNumber__c`
- **Data Type:** DOUBLE
- **Description:** The suggested amount of time to complete a single repetition of the activity.

### RepetitionCycleUOMId

- **Field API Name:** `ssot__RepetitionCycleUOMId__c`
- **Data Type:** TEXT
- **Description:** The performance frequency for the activity, for example, hourly or weekly.

### TimingCodeId

- **Field API Name:** `ssot__TimingCodeId__c`
- **Data Type:** TEXT
- **Description:** The interval for recurrences of the event. Valid values are Secondly, Minutely, Hourly, Daily, Weekly, Monthly, and Yearly.

### WeeklyActivityTimeId

- **Field API Name:** `ssot__WeeklyActivityTimeId__c`
- **Data Type:** TEXT
- **Description:** The time, day or night, when the healthcare activity is to be performed.
