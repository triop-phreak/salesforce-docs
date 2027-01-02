---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9a7259981e2469da17e195613fc8b99f4d452d80807b1619fc3e17a8a1ddc31
title: Sales Territory DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-salesterritorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesterritorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b08a463b1429eff4be9eb90e95865ff71f7f0639758d623fa58f21f6b2c4f38f
products:
  - Data 360
---
# Sales Territory DMO

## Object Properties

**Object API Name:** `ssot__SalesTerritory__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeveloperName](#developername)
- [ForecastUserId](#forecastuserid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ParentTerritoryId](#parentterritoryid)
- [TerritoryDescription](#territorydescription)
- [TerritoryModelId](#territorymodelid)
- [TerritoryType](#territorytype)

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

### DeveloperName

- **Field API Name:** `ssot__DeveloperName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the developer name.

### ForecastUserId

- **Field API Name:** `ssot__ForecastUserId__c`
- **Data Type:** TEXT
- **Description:** Unique identifier of a territory’s forecast manager. To select a ForecastUserId, select someone in the list of users assigned to the territory. This is a One to One (1:1) relationship field. SalesTerritories is the relationship name and User is the referenced object. Maximum size is 15 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each Sales Territory record and this is a Primary Key.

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
- **Description:** Required. The name of the territory. Label is Territory Label. Maximum size is 255 characters.

### ParentTerritoryId

- **Field API Name:** `ssot__ParentTerritoryId__c`
- **Data Type:** TEXT
- **Description:** The ID of the territory’s parent territory, if any. If the territory has no parent territory, this value is null. This is a One to One (1:1) relationship field. SalesTerritories is the relationship name and Sales Territory is the referenced object. Maximum size is 15 characters.

### TerritoryDescription

- **Field API Name:** `ssot__TerritoryDescription__c`
- **Data Type:** TEXT
- **Description:** The description of the territory. Label is Territory Description.

### TerritoryModelId

- **Field API Name:** `ssot__TerritoryModelId__c`
- **Data Type:** TEXT
- **Description:** Required. The ID of the territory model that the territory belongs to. Maximum size is 15 characters.

### TerritoryType

- **Field API Name:** `ssot__TerritoryType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the territory type.
