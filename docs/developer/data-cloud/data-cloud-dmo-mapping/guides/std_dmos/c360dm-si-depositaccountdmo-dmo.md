---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21dd493ea0ec87891062e1a7061c3efae8a4d16a1ba1e4978260636666ab84e3
title: Deposit Account DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-depositaccountdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-depositaccountdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 994ad2b0d4a5dbd6151fa87e4a316cc919d6b72955eb39a3d58d0be03e9b31e9
products:
  - Data 360
---
# Deposit Account DMO

## Object Properties

**Object API Name:** `ssot__DepositAccount__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FinancialAccountID** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DepositAccountType](#depositaccounttype)
- [Description](#description)
- [FinancialAccountID](#financialaccountid)
- [hasOverdraftProtection](#hasoverdraftprotection)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [isOverDraftAllowed](#isoverdraftallowed)
- [isTaxFreeSavingAccount](#istaxfreesavingaccount)
- [KQ_FinancialAccountID](#kq_financialaccountid)
- [KQ_Id](#kq_id)
- [Name](#name)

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

### DepositAccountType

- **Field API Name:** `ssot__DepositAccountType__c`
- **Data Type:** TEXT
- **Description:** The type of the deposit account. For example, Savings Account, Current Account.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Current Account.

### FinancialAccountID

- **Field API Name:** `ssot__FinancialAccountID__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DepositAccount record. Maximum size is 15 characters.

### hasOverdraftProtection

- **Field API Name:** `ssot__hasOverdraftProtection__c`
- **Data Type:** TEXT
- **Description:** Whether the customer accepts overdraft protection and its associated fees.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DepositAccount record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### isOverDraftAllowed

- **Field API Name:** `ssot__isOverDraftAllowed__c`
- **Data Type:** TEXT
- **Description:** Whether the financial account allows an overdraft (true) or not (false).

### isTaxFreeSavingAccount

- **Field API Name:** `ssot__isTaxFreeSavingAccount__c`
- **Data Type:** TEXT
- **Description:** Indicator to check if the account is tax free or not.

### KQ_FinancialAccountID

- **Field API Name:** `KQ_FinancialAccountID__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialAccountID

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Current Account.
