---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f780e76c9174c64463e5589fb71c444bc573cb353095a7561213f3c72853fdb
title: Asset Allocation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assetallocationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetallocationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f8a7e8d92a7e9cdb0a060ede383563dc88147bef73eadc437bc5e9c7afef3d1
products:
  - Data 360
---
# Asset Allocation DMO

Represents a quantity of an asset allocated at a point in time, sourced from an external system and joined to the corresponding asset.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AssetAllocation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** AssetAllocationId  

## Relationships

- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.


## Fields

- [AssetAllocationId](#assetallocationid)
- [AssetExternalId](#assetexternalid)
- [AssetId](#assetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssetAllocationId](#kq_assetallocationid)
- [KQ_AssetId](#kq_assetid)
- [Quantity](#quantity)
- [SourceSystem](#sourcesystem)
- [Timestamp](#timestamp)

### AssetAllocationId

- **Field API Name:** `AssetAllocationId__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the asset allocation record.

### AssetExternalId

- **Field API Name:** `AssetExternalId__c`
- **Data Type:** TEXT
- **Description:** The external identifier of the asset in the originating source system.

### AssetId

- **Field API Name:** `AssetId__c`
- **Data Type:** TEXT
- **Description:** The asset record this allocation applies to.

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

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssetAllocationId

- **Field API Name:** `KQ_AssetAllocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetAllocationId

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### Quantity

- **Field API Name:** `Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of the asset allocated in this record.

### SourceSystem

- **Field API Name:** `SourceSystem__c`
- **Data Type:** TEXT
- **Description:** The external system that originated this allocation record.

### Timestamp

- **Field API Name:** `Timestamp__c`
- **Data Type:** DATETIME
- **Description:** The timestamp at which this allocation was recorded.
