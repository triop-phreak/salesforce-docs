---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0066b4f498af131cacb292130d919b5527b21b1beb113a6ce9d8b4f2fb55f431
title: Financial Account Balance DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-financialaccountbalancedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountbalancedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c72e20fd135da0edf8a7a452c84af8f06792d96ca55b8152caaa23493bcb6eda
products:
  - Data 360
---
# Financial Account Balance DMO

## Object Properties

**Object API Name:** `ssot__FinancialAccountBalance__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FinancialAccountId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.


## Fields

- [Amount](#amount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [FinancialAccountId](#financialaccountid)
- [FinancialBalanceType](#financialbalancetype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [StartDate](#startdate)
- [StatementDateTime](#statementdatetime)

### Amount

- **Field API Name:** `ssot__Amount__c`
- **Data Type:** DOUBLE
- **Description:** Currency value of the balance.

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
- **Description:** Description of the Financial Account Balance.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** Effective end date of the Balance.

### FinancialAccountId

- **Field API Name:** `ssot__FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Financial Account.

### FinancialBalanceType

- **Field API Name:** `ssot__FinancialBalanceType__c`
- **Data Type:** TEXT
- **Description:** Represent various types of balances associated with a Financial Account For example, Average Balance, Escrow Balance, Available Credit, Last Statement Balance.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FinancialAccountBalance record. Maximum size is 15 characters.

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
- **Description:** Name of the Financial Account Balance.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Effective Start Date of the Balance.

### StatementDateTime

- **Field API Name:** `StatementDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date of the custodian statement covering the event.
