---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c332a11667d75e63a4462f7e3469828b6688b9794d2820de11110ae1b899b892
title: Business Period DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-businessperioddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businessperioddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72167b782bdf4a5a522ca325e0f6d841d22ea4087f1ba801b77f3739dfcf6de0
products:
  - Data 360
---
# Business Period DMO

## Object Properties

**Object API Name:** `ssot__BusinessPeriod__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [BusinessPeriodType](#businessperiodtype)
- [CalendarId](#calendarid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [FullyQualifiedLabel](#fullyqualifiedlabel)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsForecastPeriod](#isforecastperiod)
- [KQ_Id](#kq_id)
- [PeriodEndDtTm](#periodenddttm)
- [PeriodLabel](#periodlabel)
- [PeriodNumber](#periodnumber)
- [PeriodStartDtTm](#periodstartdttm)
- [QuarterLabel](#quarterlabel)
- [StartDate](#startdate)

### BusinessPeriodType

- **Field API Name:** `ssot__BusinessPeriodType__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each Business Period Type record.

### CalendarId

- **Field API Name:** `ssot__CalendarId__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each Calendar record.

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

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the period.

### FullyQualifiedLabel

- **Field API Name:** `ssot__FullyQualifiedLabel__c`
- **Data Type:** TEXT
- **Description:** The period’s complete name in the UI. For example, September FY 2016.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each Business Period record  and this is a primary key.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsForecastPeriod

- **Field API Name:** `ssot__IsForecastPeriod__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the period is associated with Collaborative Forecasts (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PeriodEndDtTm

- **Field API Name:** `ssot__PeriodEndDtTm__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the period end dt tm.

### PeriodLabel

- **Field API Name:** `ssot__PeriodLabel__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each Period Label record.

### PeriodNumber

- **Field API Name:** `ssot__PeriodNumber__c`
- **Data Type:** DOUBLE
- **Description:** If the labeling scheme of your fiscal year's quarters or months is numbered, this field indicates the relative number of the row.

### PeriodStartDtTm

- **Field API Name:** `ssot__PeriodStartDtTm__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the period start dt tm.

### QuarterLabel

- **Field API Name:** `ssot__QuarterLabel__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each Quarter Label record.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the period.
