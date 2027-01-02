---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1b2041a984c6cdafd53cce51fdae959be4c5547b08f6977984fecc4593e335f
title: Financial Account Limit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-financialaccountlimitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountlimitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a579e8614aeab46f94bd375b3d26d382eb403ddb4924798c414086062d2ddd1
products:
  - Data 360
---
# Financial Account Limit DMO

## Object Properties

**Object API Name:** `ssot__FinancialAccountLimit__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [Amount](#amount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [FinancialAccountId](#financialaccountid)
- [FinancialLimitType](#financiallimittype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [StartDate](#startdate)

### Amount

- **Field API Name:** `ssot__Amount__c`
- **Data Type:** DOUBLE
- **Description:** Currency value of the limit amount.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Currency

- **Field API Name:** `ssot__Currency__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 currency code associated with the record.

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
- **Description:** Description of the Financial Account Limit.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity ended.

### FinancialAccountId

- **Field API Name:** `ssot__FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Financial Account.

### FinancialLimitType

- **Field API Name:** `ssot__FinancialLimitType__c`
- **Data Type:** TEXT
- **Description:** Represents reference to the types of Financia Limit such as Maximum Withdrawal, Minimum Balance.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FinancialAccountLimit record. Maximum size is 15 characters.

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
- **Description:** Name of the Financial Account Limit.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity began.
