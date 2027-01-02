---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df13b6eacd6d8c764fc9a681df8d4b3d8820897473fa357666856d90e95ae783
title: Inventory Request Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-inventoryrequestitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-inventoryrequestitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b10c56a2dd51bcfad3f69a34bf1db4c9ed6b591f851c428d1733e9f0599af84f
products:
  - Data 360
---
# Inventory Request Item DMO

## Object Properties

**Object API Name:** `ssot__InventoryRequestItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **WorkOrderItemId** has a FOREIGNKEY relationship with the [Work Order Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderitemdmo-dmo.md) `Id` field.
- **WorkOrderId** has a FOREIGNKEY relationship with the [Work Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderdmo-dmo.md) `Id` field.
- **DestinationLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **SourceLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **ShipToAddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **InventoryRequestId** has a FOREIGNKEY relationship with the [Inventory Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-inventoryrequestdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DestinationLocationId](#destinationlocationid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InventoryRequestId](#inventoryrequestid)
- [InventoryRequestItemNumber](#inventoryrequestitemnumber)
- [InventoryRequestItemStatus](#inventoryrequestitemstatus)
- [KQ_AccountId](#kq_accountid)
- [KQ_CaseId](#kq_caseid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_DestinationLocationId](#kq_destinationlocationid)
- [KQ_Id](#kq_id)
- [KQ_InventoryRequestId](#kq_inventoryrequestid)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_ProductId](#kq_productid)
- [KQ_ShipToAddressId](#kq_shiptoaddressid)
- [KQ_SourceLocationId](#kq_sourcelocationid)
- [KQ_WorkOrderId](#kq_workorderid)
- [KQ_WorkOrderItemId](#kq_workorderitemid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [NeedByDateTime](#needbydatetime)
- [ProductId](#productid)
- [QuantityUOM](#quantityuom)
- [RequestedQuantity](#requestedquantity)
- [ShipmentType](#shipmenttype)
- [ShipToAddressId](#shiptoaddressid)
- [ShipToGeocodeAccuracyType](#shiptogeocodeaccuracytype)
- [ShipToLatitude](#shiptolatitude)
- [ShipToLongitude](#shiptolongitude)
- [SourceLocationId](#sourcelocationid)
- [WorkOrderId](#workorderid)
- [WorkOrderItemId](#workorderitemid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the product request line item.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The case associated with the product request line item.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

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
- **Description:** Details not recorded in the provided fields.

### DestinationLocationId

- **Field API Name:** `ssot__DestinationLocationId__c`
- **Data Type:** TEXT
- **Description:** Where the product is delivered.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this InventoryRequestItem record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InventoryRequestId

- **Field API Name:** `ssot__InventoryRequestId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Inventory Request this line is part of.

### InventoryRequestItemNumber

- **Field API Name:** `ssot__InventoryRequestItemNumber__c`
- **Data Type:** TEXT
- **Description:** An auto-assigned number that identifies the product request line item.

### InventoryRequestItemStatus

- **Field API Name:** `ssot__InventoryRequestItemStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the inventory request item. Values: Draft, Submitted, Received.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_DestinationLocationId

- **Field API Name:** `KQ_DestinationLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DestinationLocationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InventoryRequestId

- **Field API Name:** `KQ_InventoryRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InventoryRequestId

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_ShipToAddressId

- **Field API Name:** `KQ_ShipToAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShipToAddressId

### KQ_SourceLocationId

- **Field API Name:** `KQ_SourceLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceLocationId

### KQ_WorkOrderId

- **Field API Name:** `KQ_WorkOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WorkOrderId

### KQ_WorkOrderItemId

- **Field API Name:** `KQ_WorkOrderItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WorkOrderItemId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** User who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### NeedByDateTime

- **Field API Name:** `ssot__NeedByDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date the product must be delivered by.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The product associated with the product request line item.

### QuantityUOM

- **Field API Name:** `ssot__QuantityUOM__c`
- **Data Type:** TEXT
- **Description:** Units of the requested product; for example, grams, liters, or units. The picklist values can be customized.

### RequestedQuantity

- **Field API Name:** `ssot__RequestedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Required. The count or numerical value of the inventory request item quantity.

### ShipmentType

- **Field API Name:** `ssot__ShipmentType__c`
- **Data Type:** TEXT
- **Description:** The type of shipment. The values by default: None, Rush, Overnight, Next Business Day, Pick Up.

### ShipToAddressId

- **Field API Name:** `ssot__ShipToAddressId__c`
- **Data Type:** TEXT
- **Description:** The physical address where the product is needed.

### ShipToGeocodeAccuracyType

- **Field API Name:** `ssot__ShipToGeocodeAccuracyType__c`
- **Data Type:** TEXT
- **Description:** Accuracy level of the geocode for the address where the product is needed.

### ShipToLatitude

- **Field API Name:** `ssot__ShipToLatitude__c`
- **Data Type:** DOUBLE
- **Description:** Used with Longitude to specify the precise geolocation of the address where the product is needed. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### ShipToLongitude

- **Field API Name:** `ssot__ShipToLongitude__c`
- **Data Type:** DOUBLE
- **Description:** Used with Latitude to specify the precise geolocation of the address where the product is needed. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### SourceLocationId

- **Field API Name:** `ssot__SourceLocationId__c`
- **Data Type:** TEXT
- **Description:** Where the product is at the time of the request.

### WorkOrderId

- **Field API Name:** `ssot__WorkOrderId__c`
- **Data Type:** TEXT
- **Description:** The case associated with the product request item.

### WorkOrderItemId

- **Field API Name:** `ssot__WorkOrderItemId__c`
- **Data Type:** TEXT
- **Description:** The work order line item that the product request is related to.
