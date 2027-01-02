---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 270acfc45998a3bf54b304f1cc7806b034c0ce3fb4dd8ec3b5b56ac40efff786
title: Inventory Serialized Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-inventoryserializedproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-inventoryserializedproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f071cbfc9a9b88a856576d1c930b20bd530ce7b54bad59124fa73cdcb691ea2
products:
  - Data 360
---
# Inventory Serialized Product DMO

serialized products are individual, uniquely identified items within your inventory, tracked by serial numbers

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `InventorySerializedProduct_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductItemId** has a FOREIGNKEY relationship with the [Location Product Inventory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationproductinventorydmo-dmo.md) `Id` field.


## Fields

- [AssetId](#assetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExpirationDate](#expirationdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssetId](#kq_assetid)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ProductId](#kq_productid)
- [KQ_ProductItemId](#kq_productitemid)
- [OwnerId](#ownerid)
- [ProductId](#productid)
- [ProductionBatchId](#productionbatchid)
- [ProductItemId](#productitemid)
- [RowVersionText](#rowversiontext)
- [SerializedProductName](#serializedproductname)
- [SerialNumber](#serialnumber)
- [Status](#status)
- [ValuationCurrency](#valuationcurrency)

### AssetId

- **Field API Name:** `AssetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExpirationDate

- **Field API Name:** `ExpirationDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the expiration date in the YYYY-MM-DD format.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_ProductItemId

- **Field API Name:** `KQ_ProductItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductItemId

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the user who owns this record.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProductionBatchId

- **Field API Name:** `ProductionBatchId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProductItemId

- **Field API Name:** `ProductItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RowVersionText

- **Field API Name:** `RowVersionText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the row version text.

### SerializedProductName

- **Field API Name:** `SerializedProductName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the serialized product name.

### SerialNumber

- **Field API Name:** `SerialNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the serial number.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.

### ValuationCurrency

- **Field API Name:** `ValuationCurrency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the valuation currency.
