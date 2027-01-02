---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7a65d78b0643173838f5ac108310b9f91631b32fcda1294f8b63580906db8be
title: Loyalty Program Currency Subtype DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogramcurrencysubtypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramcurrencysubtypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f38c0e4e04423b516a1b7ecce1c93f6456391cd8871933e563c7fb4d14af05e8
products:
  - Data 360
---
# Loyalty Program Currency Subtype DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramCurrencySubtype__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyProgramCurrencyId** has a FOREIGNKEY relationship with the [Loyalty Program Currency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramcurrencydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramCurrencyId](#kq_loyaltyprogramcurrencyid)
- [LoyaltyProgramCurrency](#loyaltyprogramcurrency)
- [LoyaltyProgramCurrencyId](#loyaltyprogramcurrencyid)
- [Name](#name)
- [UnitCostAmount](#unitcostamount)
- [UsagePriorityNumber](#usageprioritynumber)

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
- **Description:** The description of the loyalty program currency subtype.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyProgramCurrencySubtype record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyProgramCurrencyId

- **Field API Name:** `KQ_LoyaltyProgramCurrencyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramCurrencyId

### LoyaltyProgramCurrency

- **Field API Name:** `ssot__LoyaltyProgramCurrency__c`
- **Data Type:** TEXT
- **Description:** Currency used within the loyalty program associated with the record.

### LoyaltyProgramCurrencyId

- **Field API Name:** `ssot__LoyaltyProgramCurrencyId__c`
- **Data Type:** TEXT
- **Description:** The loyalty program currency associated with the loyalty program currency subtype.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the loyalty program currency subtype.

### UnitCostAmount

- **Field API Name:** `ssot__UnitCostAmount__c`
- **Data Type:** DOUBLE
- **Description:** The monetary value of each unit of the loyalty program currency subtype.

### UsagePriorityNumber

- **Field API Name:** `ssot__UsagePriorityNumber__c`
- **Data Type:** DOUBLE
- **Description:** The usage priority number of the loyalty program currency subtype. The usage priority number decides the order in which the points are redeemed across currency subtypes when multiple currency subtypes expire on the same date.
