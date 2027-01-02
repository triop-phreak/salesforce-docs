---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d407866d3e9e03f9aa4055f867955af3a7fa1abe4d72d5fd5ec82574d549eb84
title: Financial Account Party DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-financialaccountpartydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountpartydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2308f3b2e69c6389125a616c405723ecbd4ff09e8583ec91b37e9e9227c950bb
products:
  - Data 360
---
# Financial Account Party DMO

## Object Properties

**Object API Name:** `ssot__FinancialAccountParty__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FinancialAccountId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [FinancialAccountId](#financialaccountid)
- [FinancialAccountRole](#financialaccountrole)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [isActive](#isactive)
- [isPrimaryOwner](#isprimaryowner)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_AccountId](#kq_accountid)
- [KQ_FinancialAccountId](#kq_financialaccountid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [SourceFinancialAccountRole](#sourcefinancialaccountrole)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Contact.

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Account.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Financial Account Party.

### FinancialAccountId

- **Field API Name:** `ssot__FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Financial Account.

### FinancialAccountRole

- **Field API Name:** `ssot__FinancialAccountRole__c`
- **Data Type:** TEXT
- **Description:** Reference to the Financial Party Role such as Corporation, Beneficiary, Grantor.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FinancialAccountParty record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### isActive

- **Field API Name:** `ssot__isActive__c`
- **Data Type:** TEXT
- **Description:** Whether the association is active (true or false).

### isPrimaryOwner

- **Field API Name:** `ssot__isPrimaryOwner__c`
- **Data Type:** TEXT
- **Description:** Whether the party is the Primary Owner of the associated Financial Account.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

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
- **Description:** Name of the Financial Account Party.

### SourceFinancialAccountRole

- **Field API Name:** `SourceFinancialAccountRole__c`
- **Data Type:** TEXT
- **Description:** The source system financial account role.
