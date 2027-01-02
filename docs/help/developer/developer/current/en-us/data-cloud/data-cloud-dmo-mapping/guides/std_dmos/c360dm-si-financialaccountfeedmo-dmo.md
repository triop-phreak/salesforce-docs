---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcc927dfff7775d51c080bf79e1819ee7e629e31bfbe68a4092e927318fb8ce4
title: Financial Account Fee DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-financialaccountfeedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountfeedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05b92381d028bac7129e12e3b1f8dab665f89389bec6906ba3a615a2dcd9d198
products:
  - Data 360
---
# Financial Account Fee DMO

## Object Properties

**Object API Name:** `ssot__FinancialAccountFee__dlm`  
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
- [FinancialFeeType](#financialfeetype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FinancialAccountId](#kq_financialaccountid)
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
- **Description:** Description of the Financial Account Fee.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity ended.

### FinancialAccountId

- **Field API Name:** `ssot__FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Financial Account.

### FinancialFeeType

- **Field API Name:** `ssot__FinancialFeeType__c`
- **Data Type:** TEXT
- **Description:** Represents reference to the types of Financia Limit such as Transaction Fee, Annual Membership Fee, ATM Fee.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FinancialAccountFee record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FinancialAccountId

- **Field API Name:** `KQ_FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialAccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Financial Account Fee.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity began.
