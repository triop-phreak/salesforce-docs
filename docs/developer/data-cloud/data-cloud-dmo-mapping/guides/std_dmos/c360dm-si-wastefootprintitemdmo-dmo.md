---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccd73a13ea9485c2f5884553d3c25c119c4e6a74d49e95738d58fdfce18bf2ff
title: Waste Footprint Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-wastefootprintitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-wastefootprintitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cc7e35ab80db2362be827486721abdbe768d4741046d336b42dfaea4f07e4ed
products:
  - Data 360
---
# Waste Footprint Item DMO

Represents the volume by waste type and disposal type of aggregated waste generated either as part of operations or during the end-of-life of a product.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `WasteFootprintItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentWasteFootprintId** has a FOREIGNKEY relationship with the [Waste Footprint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-wastefootprintdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisposalType](#disposaltype)
- [DisposedWasteQuantityinTonnesQty](#disposedwastequantityintonnesqty)
- [DisposedWasteQuantityPct](#disposedwastequantitypct)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLockedInd](#isrecordlockedind)
- [KQ_Id](#kq_id)
- [KQ_ParentWasteFootprintId](#kq_parentwastefootprintid)
- [ParentWasteFootprintId](#parentwastefootprintid)
- [WasteFootprintItemName](#wastefootprintitemname)
- [WasteType](#wastetype)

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

### DisposalType

- **Field API Name:** `DisposalType__c`
- **Data Type:** TEXT
- **Description:** The type of waste disposal.

### DisposedWasteQuantityinTonnesQty

- **Field API Name:** `DisposedWasteQuantityinTonnesQty__c`
- **Data Type:** DOUBLE
- **Description:** The total quantity of disposed waste for the waste type and disposal type, in metric tonnes.

### DisposedWasteQuantityPct

- **Field API Name:** `DisposedWasteQuantityPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the total disposed waste quantity attributed to the waste type and disposal type.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the waste footprint item record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRecordLockedInd

- **Field API Name:** `IsRecordLockedInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the waste footprint item record and its associated records are locked for editing.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentWasteFootprintId

- **Field API Name:** `KQ_ParentWasteFootprintId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentWasteFootprintId

### ParentWasteFootprintId

- **Field API Name:** `ParentWasteFootprintId__c`
- **Data Type:** TEXT
- **Description:** The parent waste footprint record that the waste footprint item belongs to.

### WasteFootprintItemName

- **Field API Name:** `WasteFootprintItemName__c`
- **Data Type:** TEXT
- **Description:** The name of the waste footprint item record.

### WasteType

- **Field API Name:** `WasteType__c`
- **Data Type:** TEXT
- **Description:** The type of waste.
