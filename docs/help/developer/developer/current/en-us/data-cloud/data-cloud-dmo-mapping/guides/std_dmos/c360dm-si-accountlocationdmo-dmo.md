---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb190cd83c87c0e2547a6eee8a3fbcca35c473869777662b8f61e811c9d2c1e8
title: Account Location DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accountlocationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountlocationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8b5d2df142ffed598ae0ba2382b665541d906f1b8916dc1c574758bc795bedb
products:
  - Data 360
---
# Account Location DMO

Represents a link between an account and a location in Field Service. You can associate multiple accounts with one location. For example, a shopping center location may have multiple customer accounts.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AccountLocation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [CageCode](#cagecode)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveEndDateTime](#effectiveenddatetime)
- [EffectiveStartDateTime](#effectivestartdatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [LocationId](#locationid)
- [LocationName](#locationname)
- [LocationSupplyType](#locationsupplytype)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Account record.

### CageCode

- **Field API Name:** `CageCode__c`
- **Data Type:** TEXT
- **Description:** The site-specific Commercial and Government Entity (CAGE) code for this location, if different from the parent organization's CAGE code.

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

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### EffectiveEndDateTime

- **Field API Name:** `EffectiveEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the effective end date time.

### EffectiveStartDateTime

- **Field API Name:** `EffectiveStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the effective start date time.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### LocationId

- **Field API Name:** `LocationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LocationName

- **Field API Name:** `LocationName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the location name.

### LocationSupplyType

- **Field API Name:** `LocationSupplyType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the location supply type.
