---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01d0e24f3eebc8d37218ff20b7d0bd377b6c698848970e86ff627371fbe8b7b1
title: Cc Dim Currency DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccdimcurrencydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimcurrencydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49e425f11eb252aee106f8e09ce0ce6e84461dcadee0408c0fae11dd19550e9c
products:
  - Data 360
---
# Cc Dim Currency DMO

This DMO provides details about various currencies. Each record represents an ISO 4217 currency.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcDimCurrency_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [AlphaCode](#alphacode)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultFractionDigits](#defaultfractiondigits)
- [DisplayName](#displayname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [NumericCode](#numericcode)
- [Symbol](#symbol)

### AlphaCode

- **Field API Name:** `AlphaCode__c`
- **Data Type:** TEXT
- **Description:** Alpha-3 code for the currency (for example, "USD", "EUR").

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DefaultFractionDigits

- **Field API Name:** `DefaultFractionDigits__c`
- **Data Type:** DOUBLE
- **Description:** Number of default fraction digits for the currency.

### DisplayName

- **Field API Name:** `DisplayName__c`
- **Data Type:** TEXT
- **Description:** User-friendly display name for the currency.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a currency.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### NumericCode

- **Field API Name:** `NumericCode__c`
- **Data Type:** DOUBLE
- **Description:** Numeric code for the currency.

### Symbol

- **Field API Name:** `Symbol__c`
- **Data Type:** TEXT
- **Description:** Symbol for the currency (for example, "$", "€").
