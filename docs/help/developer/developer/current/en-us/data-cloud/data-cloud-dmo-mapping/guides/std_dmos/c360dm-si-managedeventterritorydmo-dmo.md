---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70aa16a101240c21fa50a9bec72376e617f42db05b1d930afc28e4db51b74288
title: Mng Event Territory DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-managedeventterritorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventterritorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d9e639575c5700320d916dd0a56e937395781208308e9fd26c8f848f0a28839
products:
  - Data 360
---
# Mng Event Territory DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `MngEventTerritory_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ManagedEventId** has a FOREIGNKEY relationship with the [Managed Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedeventdmo-dmo.md) `Id` field.
- **TerritoryId** has a FOREIGNKEY relationship with the [Sales Territory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesterritorydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ManagedEventId](#kq_managedeventid)
- [KQ_TerritoryId](#kq_territoryid)
- [ManagedEventId](#managedeventid)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemName](#sourcesystemname)
- [TerritoryId](#territoryid)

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Id of the DMO

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ManagedEventId

- **Field API Name:** `KQ_ManagedEventId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ManagedEventId

### KQ_TerritoryId

- **Field API Name:** `KQ_TerritoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TerritoryId

### ManagedEventId

- **Field API Name:** `ManagedEventId__c`
- **Data Type:** TEXT
- **Description:** The managed event that's associated with the territory.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the record in the external system.

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the external system that generated the record.

### TerritoryId

- **Field API Name:** `TerritoryId__c`
- **Data Type:** TEXT
- **Description:** The territory that the managed event belongs to.
