---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb3138dc3848a55a3e3ca4dda54f2ac03bda871718e6e1b79bf530ea03fe113a
title: Party Financial Liability DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyfinancialliabilitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyfinancialliabilitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45eaf97a4051bc4b8dba718a37396be7e8f16043d9ec95bbc8227412536aea69
products:
  - Data 360
---
# Party Financial Liability DMO

## Object Properties

**Object API Name:** `ssot__PartyFinancialLiability__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [FinancialLiabilityType](#financialliabilitytype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [MarketValueAmount](#marketvalueamount)
- [Name](#name)
- [PartyId](#partyid)
- [StartDate](#startdate)
- [ValuationDate](#valuationdate)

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
- **Description:** Description of the Party Financial Liability.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity ended.

### FinancialLiabilityType

- **Field API Name:** `ssot__FinancialLiabilityType__c`
- **Data Type:** TEXT
- **Description:** Represents types of Financial Liability. For example, Auto Loan, Mortgage, Others.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PartyFinancialLiability record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### MarketValueAmount

- **Field API Name:** `ssot__MarketValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** Market Value of the Liability.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Party Financial Liability.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Party who owns the Liability.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when the record or activity began.

### ValuationDate

- **Field API Name:** `ssot__ValuationDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the valuation date.
