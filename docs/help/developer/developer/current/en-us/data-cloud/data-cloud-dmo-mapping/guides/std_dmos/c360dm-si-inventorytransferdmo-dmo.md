---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 585764700542fe622683bac2fe825f320c04689fcc3c61566fcfc05ea274ee52
title: Inventory Transfer DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-inventorytransferdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-inventorytransferdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d2d96ab9a36dd098336bc2dfbb600d9ef243a901ddd6e078223b780068404af
products:
  - Data 360
---
# Inventory Transfer DMO

## Object Properties

**Object API Name:** `ssot__InventoryTransfer__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DestinationLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **InventoryRequestItemId** has a FOREIGNKEY relationship with the [Inventory Request Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-inventoryrequestitemdmo-dmo.md) `Id` field.
- **InventoryRequestId** has a FOREIGNKEY relationship with the [Inventory Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-inventoryrequestdmo-dmo.md) `Id` field.
- **SourceLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **ReturnOrderId** has a FOREIGNKEY relationship with the [Return Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-returnorderdmo-dmo.md) `Id` field.
- **ReceivedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ReceivedById** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **SourceLocationProductInvId** has a FOREIGNKEY relationship with the [Location Product Inventory DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationproductinventorydmo-dmo.md) `Id` field.
- **ReturnOrderProductId** has a FOREIGNKEY relationship with the [Return Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-returnorderproductdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DestinationLocationId](#destinationlocationid)
- [ExpectedPickupDateTime](#expectedpickupdatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InventoryRequestId](#inventoryrequestid)
- [InventoryRequestItemId](#inventoryrequestitemid)
- [InventoryTransferNumber](#inventorytransfernumber)
- [InventoryTransferRecordMode](#inventorytransferrecordmode)
- [InventoryTransferStatus](#inventorytransferstatus)
- [IsProductSerialized](#isproductserialized)
- [IsReceived](#isreceived)
- [isSent](#issent)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_DestinationLocationId](#kq_destinationlocationid)
- [KQ_Id](#kq_id)
- [KQ_InventoryRequestId](#kq_inventoryrequestid)
- [KQ_InventoryRequestItemId](#kq_inventoryrequestitemid)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ProductId](#kq_productid)
- [KQ_ReceivedById](#kq_receivedbyid)
- [KQ_ReturnOrderId](#kq_returnorderid)
- [KQ_ReturnOrderProductId](#kq_returnorderproductid)
- [KQ_SourceLocationId](#kq_sourcelocationid)
- [KQ_SourceLocationProductInvId](#kq_sourcelocationproductinvid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [LastReferencedDateTime](#lastreferenceddatetime)
- [LastViewedDateTime](#lastvieweddatetime)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [ProductId](#productid)
- [QuantityUOM](#quantityuom)
- [ReceivedById](#receivedbyid)
- [ReceivedByObject](#receivedbyobject)
- [ReceivedQuantity](#receivedquantity)
- [ReturnOrderId](#returnorderid)
- [ReturnOrderProductId](#returnorderproductid)
- [SentQuantity](#sentquantity)
- [ShipmentExpectedDlvrDateTime](#shipmentexpecteddlvrdatetime)
- [ShipmentStatus](#shipmentstatus)
- [ShipmentTrackingNumber](#shipmenttrackingnumber)
- [ShipmentTrackingUrl](#shipmenttrackingurl)
- [SourceLocationId](#sourcelocationid)
- [SourceLocationProductInvId](#sourcelocationproductinvid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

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
- **Description:** The place the product is to be delivered.

### ExpectedPickupDateTime

- **Field API Name:** `ssot__ExpectedPickupDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date the product is expected to be picked up.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this InventoryTransfer record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InventoryRequestId

- **Field API Name:** `ssot__InventoryRequestId__c`
- **Data Type:** TEXT
- **Description:** The inventory request associated with the product transfer.

### InventoryRequestItemId

- **Field API Name:** `ssot__InventoryRequestItemId__c`
- **Data Type:** TEXT
- **Description:** The inventory request line item associated with the product transfer.

### InventoryTransferNumber

- **Field API Name:** `ssot__InventoryTransferNumber__c`
- **Data Type:** TEXT
- **Description:** An auto-assigned number that identifies the product transfer.

### InventoryTransferRecordMode

- **Field API Name:** `ssot__InventoryTransferRecordMode__c`
- **Data Type:** TEXT
- **Description:** If serialized, indicates when the S/N is recorded. Values: SendAndReceive —The S/N is recorded when sending or receiving. ReceiveOnly —The S/N is recorded when receiving only.

### InventoryTransferStatus

- **Field API Name:** `ssot__InventoryTransferStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the inventory transfer. Maximum size is 15 characters.

### IsProductSerialized

- **Field API Name:** `ssot__IsProductSerialized__c`
- **Data Type:** TEXT
- **Description:** True if each product item is assigned a unique identifier.

### IsReceived

- **Field API Name:** `ssot__IsReceived__c`
- **Data Type:** TEXT
- **Description:** Checkbox identifying that the product was received.

### isSent

- **Field API Name:** `ssot__isSent__c`
- **Data Type:** TEXT
- **Description:** true if the inventory transfer was sent.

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

### KQ_InventoryRequestItemId

- **Field API Name:** `KQ_InventoryRequestItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InventoryRequestItemId

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_ReceivedById

- **Field API Name:** `KQ_ReceivedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReceivedById

### KQ_ReturnOrderId

- **Field API Name:** `KQ_ReturnOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReturnOrderId

### KQ_ReturnOrderProductId

- **Field API Name:** `KQ_ReturnOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReturnOrderProductId

### KQ_SourceLocationId

- **Field API Name:** `KQ_SourceLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceLocationId

### KQ_SourceLocationProductInvId

- **Field API Name:** `KQ_SourceLocationProductInvId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceLocationProductInvId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### LastReferencedDateTime

- **Field API Name:** `ssot__LastReferencedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date the product is expected to be picked up.

### LastViewedDateTime

- **Field API Name:** `ssot__LastViewedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the product request was last viewed.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** the person responsible for the record.

### OwnerObject

- **Field API Name:** `ssot__OwnerObject__c`
- **Data Type:** TEXT
- **Description:** the name of the object in which the OwnerId value exists.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The Product being transferred.

### QuantityUOM

- **Field API Name:** `ssot__QuantityUOM__c`
- **Data Type:** TEXT
- **Description:** The units of the product, for example grams, liters, or units.

### ReceivedById

- **Field API Name:** `ssot__ReceivedById__c`
- **Data Type:** TEXT
- **Description:** who received the inventory transfer.

### ReceivedByObject

- **Field API Name:** `ssot__ReceivedByObject__c`
- **Data Type:** TEXT
- **Description:** the name of the object for which the Received By Id identifies a record.

### ReceivedQuantity

- **Field API Name:** `ssot__ReceivedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Amount of product received at the destination location.

### ReturnOrderId

- **Field API Name:** `ssot__ReturnOrderId__c`
- **Data Type:** TEXT
- **Description:** The return order associated with the product transfer.

### ReturnOrderProductId

- **Field API Name:** `ssot__ReturnOrderProductId__c`
- **Data Type:** TEXT
- **Description:** The return order line item associated with the product transfer.

### SentQuantity

- **Field API Name:** `ssot__SentQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Amount of product sent from the source location.

### ShipmentExpectedDlvrDateTime

- **Field API Name:** `ssot__ShipmentExpectedDlvrDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the product request was last modified. Its label in the user interface is Last Modified Date.

### ShipmentStatus

- **Field API Name:** `ssot__ShipmentStatus__c`
- **Data Type:** TEXT
- **Description:** Lookup field for the shipment related to the product transfer.

### ShipmentTrackingNumber

- **Field API Name:** `ssot__ShipmentTrackingNumber__c`
- **Data Type:** TEXT
- **Description:** Lookup field for the shipment related to the product transfer.

### ShipmentTrackingUrl

- **Field API Name:** `ssot__ShipmentTrackingUrl__c`
- **Data Type:** TEXT
- **Description:** Lookup field for the shipment related to the product transfer.

### SourceLocationId

- **Field API Name:** `ssot__SourceLocationId__c`
- **Data Type:** TEXT
- **Description:** Lookup field for the source location related to the product transfer.

### SourceLocationProductInvId

- **Field API Name:** `ssot__SourceLocationProductInvId__c`
- **Data Type:** TEXT
- **Description:** The product item related to the product transfer.
