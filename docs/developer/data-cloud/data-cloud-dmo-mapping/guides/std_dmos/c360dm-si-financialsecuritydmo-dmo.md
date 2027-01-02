---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ab7315412a60dd4de3ef0f57c9dffec3ba9757e1e2cc373e8d3e77a0fc365e9
title: Financial Security DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-financialsecuritydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialsecuritydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e10da5fc2a60f42e471ff057d8b097fd92fe2005398218d30ba71bd6fa3b4d6d
products:
  - Data 360
---
# Financial Security DMO

## Object Properties

**Object API Name:** `ssot__FinancialSecurity__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [FinancialExchange](#financialexchange)
- [FinancialSecurityClass](#financialsecurityclass)
- [FinancialSecuritySubClass](#financialsecuritysubclass)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PriceAmount](#priceamount)
- [SecurityIdentifier](#securityidentifier)
- [Symbol](#symbol)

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
- **Description:** Description of the Financial Security.

### FinancialExchange

- **Field API Name:** `ssot__FinancialExchange__c`
- **Data Type:** TEXT
- **Description:** Reference to the Financial Exchange. For example, NYSE, NASDAQ.

### FinancialSecurityClass

- **Field API Name:** `FinancialSecurityClass__c`
- **Data Type:** TEXT
- **Description:** Specifies the financial security asset class.

### FinancialSecuritySubClass

- **Field API Name:** `FinancialSecuritySubClass__c`
- **Data Type:** TEXT
- **Description:** Specifies the financial security subclass of the asset class.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FinancialSecurity record. Maximum size is 15 characters.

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
- **Description:** Name of the Financial Security.

### PriceAmount

- **Field API Name:** `ssot__PriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Current price of the Security.

### SecurityIdentifier

- **Field API Name:** `ssot__SecurityIdentifier__c`
- **Data Type:** TEXT
- **Description:** Security Identifer.

### Symbol

- **Field API Name:** `Symbol__c`
- **Data Type:** TEXT
- **Description:** The ticker symbol that is used to uniquely identify the publicly traded securities in a stock exchange.
