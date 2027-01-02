---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 400b9fc90328445fbe7bb7ddac7441ec0aeadf4f6ce978a1a386e5f286845630
title: Cc Dim Date DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccdimdatedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimdatedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01f07675446d7010cbb4353ff085d807374c1791ff5d1802aa8e093f8313c35f
products:
  - Data 360
---
# Cc Dim Date DMO

This DMO contains various attributes related to dates, providing detailed temporal information. Each record represents a calendar date and its component parts (year, quarter, month, week, day).

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcDimDate_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DayDisplayName](#daydisplayname)
- [DayOfMonth](#dayofmonth)
- [DayOfWeek](#dayofweek)
- [DayOfWeekLong](#dayofweeklong)
- [DayOfWeekShort](#dayofweekshort)
- [DayOfYear](#dayofyear)
- [DayTimestamp](#daytimestamp)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MonthDisplayName](#monthdisplayname)
- [MonthId](#monthid)
- [MonthOfYear](#monthofyear)
- [MonthOfYearLong](#monthofyearlong)
- [MonthOfYearShort](#monthofyearshort)
- [MonthTimestamp](#monthtimestamp)
- [QuarterDisplayName](#quarterdisplayname)
- [QuarterId](#quarterid)
- [QuarterLong](#quarterlong)
- [QuarterOfYear](#quarterofyear)
- [QuarterShort](#quartershort)
- [QuarterTimestamp](#quartertimestamp)
- [WeekDisplayName](#weekdisplayname)
- [WeekId](#weekid)
- [WeekOfYear](#weekofyear)
- [WeekOfYearLong](#weekofyearlong)
- [WeekOfYearShort](#weekofyearshort)
- [WeekTimestamp](#weektimestamp)
- [WeekYearDisplayName](#weekyeardisplayname)
- [WeekYearId](#weekyearid)
- [WeekYearOfEra](#weekyearofera)
- [WeekYearTimestamp](#weekyeartimestamp)
- [YearDisplayName](#yeardisplayname)
- [YearId](#yearid)
- [YearOfEra](#yearofera)
- [YearTimestamp](#yeartimestamp)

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

### DayDisplayName

- **Field API Name:** `DayDisplayName__c`
- **Data Type:** TEXT
- **Description:** User-friendly display name for the day.

### DayOfMonth

- **Field API Name:** `DayOfMonth__c`
- **Data Type:** DOUBLE
- **Description:** Day number within the month (1-31).

### DayOfWeek

- **Field API Name:** `DayOfWeek__c`
- **Data Type:** DOUBLE
- **Description:** Day number within the week (for example, 1 for Monday).

### DayOfWeekLong

- **Field API Name:** `DayOfWeekLong__c`
- **Data Type:** TEXT
- **Description:** Long name for the day of the week (for example, "Monday").

### DayOfWeekShort

- **Field API Name:** `DayOfWeekShort__c`
- **Data Type:** TEXT
- **Description:** Short name for the day of the week (for example, "Mon").

### DayOfYear

- **Field API Name:** `DayOfYear__c`
- **Data Type:** DOUBLE
- **Description:** Day number within the year (1-366).

### DayTimestamp

- **Field API Name:** `DayTimestamp__c`
- **Data Type:** DATEONLY
- **Description:** Timestamp representing the start of the day.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a specific day.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MonthDisplayName

- **Field API Name:** `MonthDisplayName__c`
- **Data Type:** TEXT
- **Description:** User-friendly display name for the month (for example, 'January')

### MonthId

- **Field API Name:** `MonthId__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a specific month.

### MonthOfYear

- **Field API Name:** `MonthOfYear__c`
- **Data Type:** DOUBLE
- **Description:** Month number within the year (1-12).

### MonthOfYearLong

- **Field API Name:** `MonthOfYearLong__c`
- **Data Type:** TEXT
- **Description:** Long representation of the month of the year (for example, 'Jan').

### MonthOfYearShort

- **Field API Name:** `MonthOfYearShort__c`
- **Data Type:** TEXT
- **Description:** Short representation of the month of the year.

### MonthTimestamp

- **Field API Name:** `MonthTimestamp__c`
- **Data Type:** DATEONLY
- **Description:** Timestamp representing the start of the month.

### QuarterDisplayName

- **Field API Name:** `QuarterDisplayName__c`
- **Data Type:** TEXT
- **Description:** User-friendly display name for the quarter

### QuarterId

- **Field API Name:** `QuarterId__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a specific quarter.

### QuarterLong

- **Field API Name:** `QuarterLong__c`
- **Data Type:** TEXT
- **Description:** Long representation of the quarter.

### QuarterOfYear

- **Field API Name:** `QuarterOfYear__c`
- **Data Type:** DOUBLE
- **Description:** Quarter number within the year (1-4).

### QuarterShort

- **Field API Name:** `QuarterShort__c`
- **Data Type:** TEXT
- **Description:** Short representation of the quarter.

### QuarterTimestamp

- **Field API Name:** `QuarterTimestamp__c`
- **Data Type:** DATEONLY
- **Description:** Timestamp representing the start of the quarter.

### WeekDisplayName

- **Field API Name:** `WeekDisplayName__c`
- **Data Type:** TEXT
- **Description:** User-friendly display name for the week.

### WeekId

- **Field API Name:** `WeekId__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a specific week.

### WeekOfYear

- **Field API Name:** `WeekOfYear__c`
- **Data Type:** DOUBLE
- **Description:** Week number within the year (1-53).

### WeekOfYearLong

- **Field API Name:** `WeekOfYearLong__c`
- **Data Type:** TEXT
- **Description:** Long representation of the week of the year.

### WeekOfYearShort

- **Field API Name:** `WeekOfYearShort__c`
- **Data Type:** TEXT
- **Description:** Short representation of the week of the year.

### WeekTimestamp

- **Field API Name:** `WeekTimestamp__c`
- **Data Type:** DATEONLY
- **Description:** Timestamp representing the start of the week.

### WeekYearDisplayName

- **Field API Name:** `WeekYearDisplayName__c`
- **Data Type:** TEXT
- **Description:** User-friendly display name for the week-year.

### WeekYearId

- **Field API Name:** `WeekYearId__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a specific week-year.

### WeekYearOfEra

- **Field API Name:** `WeekYearOfEra__c`
- **Data Type:** DOUBLE
- **Description:** Week-year number within its era.

### WeekYearTimestamp

- **Field API Name:** `WeekYearTimestamp__c`
- **Data Type:** DATEONLY
- **Description:** Timestamp representing the start of the week-year.

### YearDisplayName

- **Field API Name:** `YearDisplayName__c`
- **Data Type:** TEXT
- **Description:** User-friendly display name for the year.

### YearId

- **Field API Name:** `YearId__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a specific year.

### YearOfEra

- **Field API Name:** `YearOfEra__c`
- **Data Type:** DOUBLE
- **Description:** Year number within its era.

### YearTimestamp

- **Field API Name:** `YearTimestamp__c`
- **Data Type:** DATEONLY
- **Description:** Timestamp representing the start of the year.
