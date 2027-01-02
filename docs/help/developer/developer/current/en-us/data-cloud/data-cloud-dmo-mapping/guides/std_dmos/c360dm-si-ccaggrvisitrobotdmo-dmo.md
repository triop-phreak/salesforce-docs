---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79413428cdfd74d2ea59d8ae657c4ac9a470efa6d77cb33587734e3710a68653
title: Cc Aggr Visit Robot DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccaggrvisitrobotdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccaggrvisitrobotdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92367502db169ae98284c60d924e140fdcd40def81e6ba80630091ce27babfdf
products:
  - Data 360
---
# Cc Aggr Visit Robot DMO

This DMO aggregates robot visit data by user agent details, date, site, registration status, device class, and locale.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcAggrVisitRobot_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** SiteId  

## Relationships

- **SiteId** has a FOREIGNKEY relationship with the [Cc Dim Site DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimsitedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceBrand](#devicebrand)
- [DeviceClassCode](#deviceclasscode)
- [DeviceMarketName](#devicemarketname)
- [InternalOrganizationId](#internalorganizationid)
- [IsRegistered](#isregistered)
- [KQ_SiteId](#kq_siteid)
- [LocaleCode](#localecode)
- [NumberOfVisits](#numberofvisits)
- [SiteId](#siteid)
- [UaClass](#uaclass)
- [UaEngine](#uaengine)
- [UaFamily](#uafamily)
- [UaOs](#uaos)
- [UaOsFamily](#uaosfamily)
- [VisitDate](#visitdate)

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

### DeviceBrand

- **Field API Name:** `DeviceBrand__c`
- **Data Type:** TEXT
- **Description:** Device brand (from ccdw_dim_user_agent).

### DeviceClassCode

- **Field API Name:** `DeviceClassCode__c`
- **Data Type:** TEXT
- **Description:** Code for the device classification.

### DeviceMarketName

- **Field API Name:** `DeviceMarketName__c`
- **Data Type:** TEXT
- **Description:** Device market name (from ccdw_dim_user_agent).

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRegistered

- **Field API Name:** `IsRegistered__c`
- **Data Type:** BOOLEAN
- **Description:** Boolean indicating if the customer was registered.

### KQ_SiteId

- **Field API Name:** `KQ_SiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SiteId

### LocaleCode

- **Field API Name:** `LocaleCode__c`
- **Data Type:** TEXT
- **Description:** Abbreviated locale code.

### NumberOfVisits

- **Field API Name:** `NumberOfVisits__c`
- **Data Type:** DOUBLE
- **Description:** Total number of visits.

### SiteId

- **Field API Name:** `SiteId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_site.

### UaClass

- **Field API Name:** `UaClass__c`
- **Data Type:** TEXT
- **Description:** User agent classification (from ccdw_dim_user_agent).

### UaEngine

- **Field API Name:** `UaEngine__c`
- **Data Type:** TEXT
- **Description:** User agent engine (from ccdw_dim_user_agent).

### UaFamily

- **Field API Name:** `UaFamily__c`
- **Data Type:** TEXT
- **Description:** User agent family (from ccdw_dim_user_agent).

### UaOs

- **Field API Name:** `UaOs__c`
- **Data Type:** TEXT
- **Description:** Operating system (from ccdw_dim_user_agent).

### UaOsFamily

- **Field API Name:** `UaOsFamily__c`
- **Data Type:** TEXT
- **Description:** Operating system family (from ccdw_dim_user_agent).

### VisitDate

- **Field API Name:** `VisitDate__c`
- **Data Type:** DATEONLY
- **Description:** Date of the sales submission.
