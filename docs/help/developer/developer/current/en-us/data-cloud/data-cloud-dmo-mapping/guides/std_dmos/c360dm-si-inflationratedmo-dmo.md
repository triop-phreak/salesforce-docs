---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9e2a0d619b05157689168423f7591f9c67ba14fb55b0ad049fb18eba1da7ac6
title: Inflation Rate DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-inflationratedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-inflationratedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8441ec1835c9dd37238d79f9c5a61cdc38ae108e97036bddd7eade212eaaf30
products:
  - Data 360
---
# Inflation Rate DMO

Represents the inflation rates that are used to adjust currency values from one year to another.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `InflationRate_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceDataLoadLogId** has a FOREIGNKEY relationship with the [Reference Data Load Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.md) `Id` field.


## Fields

- [CalendarYear](#calendaryear)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrencyCode](#currencycode)
- [DataSource](#datasource)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InflationRateName](#inflationratename)
- [InflationRatePct](#inflationratepct)
- [InflationRateUnqKeyIdentifier](#inflationrateunqkeyidentifier)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ReferenceDataLoadLogId](#kq_referencedataloadlogid)
- [ReferenceDataLoadLogId](#referencedataloadlogid)
- [ShouldLockDtastUpdtForRec](#shouldlockdtastupdtforrec)

### CalendarYear

- **Field API Name:** `CalendarYear__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the calendar year.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrencyCode

- **Field API Name:** `CurrencyCode__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 code identifying the currency used in the transaction or record.

### DataSource

- **Field API Name:** `DataSource__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the data source.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external identifier.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InflationRateName

- **Field API Name:** `InflationRateName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the inflation rate name.

### InflationRatePct

- **Field API Name:** `InflationRatePct__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the inflation rate pct.

### InflationRateUnqKeyIdentifier

- **Field API Name:** `InflationRateUnqKeyIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the inflation rate unq key identifier.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReferenceDataLoadLogId

- **Field API Name:** `KQ_ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReferenceDataLoadLogId

### ReferenceDataLoadLogId

- **Field API Name:** `ReferenceDataLoadLogId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShouldLockDtastUpdtForRec

- **Field API Name:** `ShouldLockDtastUpdtForRec__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record should lock dtast updt for rec (true) or not (false).
