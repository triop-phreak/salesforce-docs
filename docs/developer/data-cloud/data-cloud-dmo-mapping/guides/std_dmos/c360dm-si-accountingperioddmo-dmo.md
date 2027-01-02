---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2925c8af8ae9b0b6708689f57ac36ff14a8b14d477c181ffc16a9eede6e51ccb
title: Accounting Period DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accountingperioddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountingperioddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9c74b6deaaf4ec762f2f8e34e62e223138d97b6b71551871f4be1890df71e74
products:
  - Data 360
---
# Accounting Period DMO

## Object Properties

**Object API Name:** `ssot__AccountingPeriod__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AccountingPeriodStatus](#accountingperiodstatus)
- [CalendarId](#calendarid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [FinancialYear](#financialyear)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [StartDate](#startdate)

### AccountingPeriodStatus

- **Field API Name:** `ssot__AccountingPeriodStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the accounting period status.

### CalendarId

- **Field API Name:** `ssot__CalendarId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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
- **Description:** Date and time when the record or activity ended.

### FinancialYear

- **Field API Name:** `ssot__FinancialYear__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the financial year.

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

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity began.
