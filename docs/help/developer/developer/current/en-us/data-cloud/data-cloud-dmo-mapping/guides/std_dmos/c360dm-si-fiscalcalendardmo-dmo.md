---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4f284aeaf5d3d5730738d1510f1368a63cbe6f0e700c36aee8ea4c5b367b6cc
title: Fiscal Calendar DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fiscalcalendardmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fiscalcalendardmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6da23e72cf8710a964d50dddad6b9966935eeec20d8d10ec7358a499bd02db9
products:
  - Data 360
---
# Fiscal Calendar DMO

## Object Properties

**Object API Name:** `ssot__FiscalCalendar__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DayDate](#daydate)
- [FiscalMonthFirstDayDate](#fiscalmonthfirstdaydate)
- [FiscalQuarterFirstDayDate](#fiscalquarterfirstdaydate)
- [FiscalWeekFirstDayDate](#fiscalweekfirstdaydate)
- [FiscalYearFirstDayDate](#fiscalyearfirstdaydate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MonthNumber](#monthnumber)
- [QuarterNumber](#quarternumber)
- [WeekNumber](#weeknumber)
- [YearNumber](#yearnumber)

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

### DayDate

- **Field API Name:** `ssot__DayDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the day date in the YYYY-MM-DD format.

### FiscalMonthFirstDayDate

- **Field API Name:** `ssot__FiscalMonthFirstDayDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the fiscal month first day date in the YYYY-MM-DD format.

### FiscalQuarterFirstDayDate

- **Field API Name:** `ssot__FiscalQuarterFirstDayDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the fiscal quarter first day date in the YYYY-MM-DD format.

### FiscalWeekFirstDayDate

- **Field API Name:** `ssot__FiscalWeekFirstDayDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the fiscal week first day date in the YYYY-MM-DD format.

### FiscalYearFirstDayDate

- **Field API Name:** `ssot__FiscalYearFirstDayDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the fiscal year first day date in the YYYY-MM-DD format.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MonthNumber

- **Field API Name:** `ssot__MonthNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the month number. Do not include currency symbols or commas.

### QuarterNumber

- **Field API Name:** `ssot__QuarterNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the quarter number. Do not include currency symbols or commas.

### WeekNumber

- **Field API Name:** `ssot__WeekNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the week number. Do not include currency symbols or commas.

### YearNumber

- **Field API Name:** `ssot__YearNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the year number. Do not include currency symbols or commas.
