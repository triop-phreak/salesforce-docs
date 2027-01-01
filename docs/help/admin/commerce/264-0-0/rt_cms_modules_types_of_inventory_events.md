---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 753824e2a499d61661138f5f6b98807c1b121b6bba61cfdbefac2a8600bed5dd
title: Types of Inventory Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_types_of_inventory_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_types_of_inventory_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 243dd2373e6da28954c777c33b9bf7ef706481fa6de560a0f7ab0f323f5fc84d
description: View the different export event types in Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Types of Inventory Events

View the different export event types in Point of Sale CMS.

## Advanced Shipping Notice Inventory Events

Monitor the status of incoming shipments in Point of Sale CMS with Advanced Shipping Notices (ASN).

### ASN\_RECEIVED\_EVENT

This event is triggered if an ASN is received, either via Feed or manual upload. It signifies that Point of Sale successfully received your ASN, and the items are now within the inventory system, awaiting further processing. If you configured an ASN\_RECEIVED\_EVENT, you’ll receive a corresponding file for this event each time a new feed is received or if you manually upload an ASN.

### ASN\_PARTIALLY\_RECEIVED\_EVENT

After the ASN is available in the PS System, you can receive its associated items using the POS app, found under the **Inventory** tab, by selecting the "Receiving From Warehouse or Store" deep link.

When you scan a package or manually enter a carton ID or pallet ID from the received shipment, the system triggers an ASN\_PARTIALLY\_RECEIVED\_EVENT. This event signifies that you received one carton or one pallet from the shipment. The generated file shows a "**COMPLETE**" status for the items within the received carton(s). For each received carton or pallet, one ASN\_PARTIALLY\_RECEIVED\_EVENT event is triggered, except for the last carton or pallet.

After the final carton or pallet is scanned, an ASN\_RECEIVE\_COMPLETED\_EVENT is triggered.

### ASN\_RECEIVE\_COMPLETED\_EVENT

When you scan a package or manually enter a pallet ID and that pallet ID is the only one in the entire shipment, the system triggers an ASN\_RECEIVE\_COMPLETED\_EVENT. This event indicates that the entire shipment was successfully received. However, if there are multiple pallets, the system continues to trigger ASN\_PARTIALLY\_RECEIVED\_EVENT events for each received pallet.

### ASN Rejected Events

When you create an export job, the event type list includes an ASN rejected events option. This option isn’t supported. Don’t select it. Use the ASN received, ASN partially received, or ASN completed events instead.

### Field Mappings

The table lists the available Field Mappings related to ASNs.

 
| Field Mapping | Description |
| --- | --- |
| ASN\_EventType | Type of event associated with the ASN, such as creation, update, or cancellation. |
| ASN\_TransferType | Indicates the transfer type, such as interstore, warehouse to store, or supplier to warehouse. |
| ASN\_InventoryTransferID | Unique identifier for the inventory transfer associated with the ASN. |
| ASN\_OrderID | Unique identifier of the order related to this ASN. |
| ASN\_PONumber | Purchase order number that the ASN is fulfilling. |
| ASN\_BillOfLadingID | Identification number found on the Bill of Lading, which is a legal document between the shipper and carrier. |
| ASN\_TrackingNumber | Tracking number provided by the shipping carrier for the shipment. |
| ASN\_FromID | Identifier of the location or entity from which the goods are shipped. |
| ASN\_ToID | Identifier of the destination location or entity to which the goods are being sent. |
| ASN\_ProductCount | Total number of different products included in the ASN. |
| ASN\_ProductImageLinks | URLs linking to images of the products included in the ASN. |
| ASN\_Status | Current status of the ASN, such as pending, in transit, or delivered. |
| ASN\_CreatedOn | Date and time that the ASN was created. |
| ASN\_DueOn | Expected date on which the goods arrive at their destination. |
| ASN\_LastProcessedById | Unique identifier of the last user who processed the ASN. |
| ASN\_LastProcessedByName | Name of the last user who processed the ASN. |
| ASN\_UpdatedOn | Date and time that the ASN was last updated. |
| ASN\_VendorID | Unique identifier of the vendor associated with the ASN. |
| ASN\_ReceivedOn | Date and time that the goods were received. |
| ASN\_CancelledOn | Date and time that the ASN was canceled, if applicable. |
| ASN\_ExportDate | Date on which the ASN data was exported from the system. |
| ASN\_ItemStatus | Status of individual items within the ASN, such as ordered, backordered, or canceled. |
| ASN\_TransferID | Unique identifier for the transfer transaction associated with the ASN. |
| ASN\_PalletID | Identification number of the pallet used in the shipment. |
| ASN\_CartonID | Identification number of the carton used in the shipment. |
| ASN\_ProductID | Unique identifier for each product listed in the ASN. |
| ASN\_ProductTitle | Title or name of the product. |
| ASN\_ProductImageURL | URL of the image representing the product. |
| ASN\_QuantityOrdered | Quantity of the product ordered. |
| ASN\_QuantityTransferred | Quantity of the product that’s been transferred. |
| ASN\_QuantityReceived | Quantity of the product that’s been received. |
| ASN\_Shipper | Company or individual responsible for shipping the goods. |
| ASN\_ShippedOn | Date and time that the goods were shipped. |
| ASN\_ItemTrackingNumber | Tracking number associated with a specific item in the shipment. |
| ASN\_EstimatedDeliveryOn | Estimated date of delivery of the goods. |
| ASN\_DeliveredOn | Actual date on which the goods were delivered. |
| ASN\_ReceivedBy | Individual or department that received the goods. |
| ASN\_ReasonCode | Code that explains the reason for a return or adjustment. |
| ASN\_ReasonText | Text description accompanying the reason code, explaining the context or details. |
| ASN\_Color | Color spec of the product, if applicable. |
| ASN\_Size | Size spec of the product, if applicable. |
| ASN\_GTIN | Global Trade Item Number, a unique identifier for trade items developed by GS1. |
| ASN\_ExternalDocNumber | Reference number to an external document related to the ASN. |
| ASN\_ExternalLineNumber | Line number from an external document that correlates with a specific item in the ASN. |
| ASN\_Description | Detailed description of the ASN or items within it. |
| ASN\_IsManualAdd | Indicates whether the ASN was added manually to the system. |
| ASN\_SerialNumbers | Serial numbers of the products, if applicable. |

## Blind Receive Inventory Events

Configure inventory events to receive shipping notifications without advanced notice information.

### BLIND\_RECEIVE\_STARTED\_EVENT

Within the POS app, under the **Inventory** tab, there's a deep link labeled "**Blind Receive**" that allows you to receive shipments without relying on ASN information. When you start the Blind Receive process, and if you've configured BLIND\_RECEIVE\_STARTED\_EVENT, a file notification indicates that the blind receive process was initiated.

### BLIND\_RECEIVE\_PAUSED\_EVENT

After starting the Blind Receive process, you have the flexibility to either pause or complete it. If you select to pause the process, you'll receive a BLIND\_RECEIVE\_PAUSED\_EVENT file notification, signifying that the Blind Receive process was temporarily paused. The received file contain the data of the items that you've received up to that moment.

### BLIND\_RECEIVE\_IN\_PROGRESS\_EVENT

If a paused blind receive process is resumed, you'll receive a BLIND\_RECEIVE\_IN\_PROGRESS\_EVENT file notification. This indicates that the Blind Receive process was reinitiated and is currently in progress again. Similar to the previous event, the received file contains the data of the items received thus far.

### BLIND\_RECEIVE\_COMPLETED\_EVENT

You’ll receive a BLIND\_RECEIVE\_COMPLETED\_EVENT file notification. This notification signifies that the Blind Receive process was fully executed and completed. The received file contains the comprehensive data of all the items that you received during the process.

### Field Mappings

The table lists the available Field Mappings related to blind receivings.

 
| Field Mapping | Description |
| --- | --- |
| BLD\_EventType | Type of event associated with the blind receiving, such as creation, update, or cancellation. |
| BLD\_TransferType | Indicates the transfer, such as interstore, warehouse to store, or supplier to warehouse. |
| BLD\_InventoryTransferID | Unique identifier for the inventory transfer associated with the blind receiving. |
| BLD\_OrderID | Unique identifier of the order related to this blind receiving. |
| BLD\_PONumber | Purchase order number that the blind receiving is fulfilling. |
| BLD\_BillOfLadingID | Identification number found on the Bill of Lading, a legal document between the shipper and carrier. |
| BLD\_TrackingNumber | Tracking number provided by the shipping carrier for the shipment. |
| BLD\_FromID | Identifier of the location or entity from which the goods are shipped. |
| BLD\_ToID | Identifier of the destination location or entity to which the goods are being sent. |
| BLD\_ProductCount | Total number of different products included in the blind receiving. |
| BLD\_ProductImageLinks | URLs linking to images of the products included in the blind receiving. |
| BLD\_Status | Current status of the blind receiving, such as pending, in transit, or received. |
| BLD\_CreatedOn | Date and time the blind receiving was created. |
| BLD\_DueOn | Expected date on which the goods arrive at their destination. |
| BLD\_LastProcessedById | Unique identifier of the last user who processed the blind receiving. |
| BLD\_LastProcessedByName | Name of the last user who processed the blind receiving. |
| BLD\_UpdatedOn | Date and time that the blind receiving was last updated. |
| BLD\_VendorID | Unique identifier of the vendor associated with the blind receiving. |
| BLD\_ReceivedOn | Date and time that the goods were received. |
| BLD\_CancelledOn | Date and time that the blind receiving was canceled, if applicable. |
| BLD\_ExportDate | Date on which the blind receiving data was exported from the system. |
| BLD\_ItemStatus | Status of individual items within the blind receiving, such as ordered, backordered, or canceled. |
| BLD\_TransferID | Unique identifier for the transfer transaction associated with the blind receiving. |
| BLD\_PalletID | Identification number of the pallet used in the shipment. |
| BLD\_CartonID | Identification number of the carton used in the shipment. |
| BLD\_ProductID | Unique identifier for each product listed in the blind receiving. |
| BLD\_ProductTitle | Title or name of the product. |
| BLD\_ProductImageURL | URL of the image representing the product. |
| BLD\_QuantityOrdered | Quantity of the product ordered. |
| BLD\_QuantityTransferred | Quantity of the product that’s been transferred. |
| BLD\_QuantityReceived | Quantity of the product that’s been received. |
| BLD\_Shipper | Company or individual responsible for shipping the goods. |
| BLD\_ShippedOn | Date and time that the goods were shipped. |
| BLD\_ItemTrackingNumber | Tracking number associated with a specific item in the shipment. |
| BLD\_EstimatedDeliveryOn | Estimated date of delivery of the goods. |
| BLD\_DeliveredOn | Actual date on which the goods were delivered. |
| BLD\_ReceivedBy | Individual or department that received the goods. |
| BLD\_ReasonCode | Code that explains the reason for a return or adjustment. |
| BLD\_ReasonText | Text description accompanying the reason code, explaining the context or details. |
| BLD\_Color | Color spec of the product, if applicable. |
| BLD\_Size | Size spec of the product, if applicable. |
| BLD\_GTIN | Global Trade Item Number, a unique identifier for trade items developed by GS1. |
| BLD\_ExternalDocNumber | Reference number to an external document related to the blind receiving. |
| BLD\_ExternalLineNumber | Line number from an external document that correlates with a specific item in the blind receiving. |
| BLD\_Description | Detailed description of the blind receiving or items within it. |
| BLD\_SerialNumbers | Serial numbers of the products, if applicable. |

## Corporate Transfers Inventory Events

Track key stages such as transfer creation, completion, and cancellation to monitor and manage inventory flow

### CTS\_TRANSFER\_STARTED\_EVENT

When an STS transfer is created in CMS, a file is created indicating that the transfer was created.

### CTS\_TRANSFER\_COMPLETED\_EVENT

After the store associate is done scanning all items and taps the "Complete Transfer" deep link, the transfer process finishes and a CTS\_TRANSFER\_COMPLETED\_EVENT is triggered. This event creates a file with data of all the transferred items.

Each box that is shipped in a corporate transfer triggers this event.

### CTS\_TRANSFER\_CANCELLED\_EVENT

A file is created if a transfer was canceled.

### Field Mappings

The table lists the available Field Mappings related to corporate transfers.

 
| Field Mapping | Description |
| --- | --- |
| CTS\_EventType | Type of event associated with the corporate transfer, such as creation, update, or cancellation. |
| CTS\_TransferType | Indicates the transfer, such as interstore, warehouse to store, or supplier to warehouse. |
| CTS\_InventoryTransferID | Unique identifier for the inventory transfer associated with the corporate transfer. |
| CTS\_OrderID | Unique identifier of the order related to this corporate transfer. |
| CTS\_PONumber | Purchase order number that the corporate transfer is fulfilling. |
| CTS\_BillOfLadingID | Identification number found on the Bill of Lading, a legal document between the shipper and carrier. |
| CTS\_TrackingNumber | Tracking number provided by the shipping carrier for the shipment. |
| CTS\_FromID | Identifier of the location or entity from which the goods are shipped. |
| CTS\_ToID | Identifier of the destination location or entity to which the goods are being sent. |
| CTS\_ProductCount | Total number of different products included in the corporate transfer. |
| CTS\_ProductImageLinks | URLs linking to images of the products included in the corporate transfer. |
| CTS\_Status | Current status of the corporate transfer, such as pending, in transit, or received. |
| CTS\_CreatedOn | Date and time the corporate transfer was created. |
| CTS\_DueOn | Expected date on which the goods arrive at their destination. |
| CTS\_LastProcessedById | Unique identifier of the last user who processed the corporate transfer. |
| CTS\_LastProcessedByName | Name of the last user who processed the corporate transfer. |
| CTS\_UpdatedOn | Date and time the corporate transfer was last updated. |
| CTS\_VendorID | Unique identifier of the vendor associated with the corporate transfer. |
| CTS\_ReceivedOn | Date and time the goods were received. |
| CTS\_CancelledOn | Date and time the corporate transfer was canceled, if applicable. |
| CTS\_ExportDate | Date on which the corporate transfer data was exported from the system. |
| CTS\_ItemStatus | Status of individual items within the corporate transfer, such as ordered, back-ordered, or canceled. |
| CTS\_TransferID | Unique identifier for the transfer transaction associated with the corporate transfer. |
| CTS\_PalletID | Identification number of the pallet used in the shipment. |
| CTS\_CartonID | Identification number of the carton used in the shipment. |
| CTS\_ProductID | Unique identifier for each product listed in the corporate transfer. |
| CTS\_ProductTitle | Title or name of the product. |
| CTS\_ProductImageURL | URL of the image representing the product. |
| CTS\_QuantityOrdered | Quantity of the product ordered. |
| CTS\_QuantityTransferred | Quantity of the product that's been transferred. |
| CTS\_QuantityReceived | Quantity of the product that's been received. |
| CTS\_Shipper | Company or individual responsible for shipping the goods. |
| CTS\_ShippedOn | Date and time the goods were shipped. |
| CTS\_ItemTrackingNumber | Tracking number associated with a specific item in the shipment. |
| CTS\_EstimatedDeliveryOn | Estimated date of delivery of the goods. |
| CTS\_DeliveredOn | Actual date on which the goods were delivered. |
| CTS\_ReceivedBy | Individual or department that received the goods. |
| CTS\_ReasonCode | Code that explains the reason for a return or adjustment. |
| CTS\_ReasonText | Text description accompanying the reason code, explaining the context or details. |
| CTS\_Color | Color spec of the product, if applicable. |
| CTS\_Size | Size spec of the product, if applicable. |
| CTS\_GTIN | Global Trade Item Number, a unique identifier for trade items developed by GS1. |
| CTS\_ExternalDocNumber | Reference number to an external document related to the corporate transfer. |
| CTS\_ExternalLineNumber | Line number from an external document that correlates with a specific item in the corporate transfer. |
| CTS\_Description | Detailed description of the corporate transfer or items within it. |
| CTS\_UploadNumber | Transfer group in a multitransfer corporate transfer file. [Learn More](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_store_to_store_initiated_transfers.htm&release=264.0.0&type=5 "Merchants can create Corporate Transfers (CTS) in the Point of Sale CMS automatically by uploading a CSV file with inventory transfer information. This action will initiate a store-to-store transfer. After the file is uploaded, it'll be sent to the store's POS app. Store associates can then start packing the products for the store-to-store transfer.") |

## Cycle Count Inventory Events

Track and manage inventory efficiently, and obtain real-time updates on the cycle count status.

### CYC\_TRANSFER\_CREATED\_EVENT

The CYC\_TRANSFER\_CREATED\_EVENT occurs if a new cycle count transfer is initiated within the inventory management system. This event signifies the creation of a transfer request specifically for cycle counting purposes. If this event is triggered, it means that a cycle count was scheduled or requested, but the counting process hasn't commenced.

### CYC\_TRANSFER\_STARTED\_EVENT

If the cycle-counting process begins, the CYC\_TRANSFER\_STARTED\_EVENT is generated. This event indicates that the actual counting of inventory items started.

### CYC\_TRANSFER\_COMPLETED\_EVENT

When the cycle-counting process finishes, the CYC\_TRANSFER\_COMPLETED\_EVENT is triggered. This event marks the end of the counting phase and indicates that all items scheduled for cycle counting were verified and accounted for.

### CYC\_TRANSFER\_CANCELLED\_EVENT

In certain situations, a cycle count transfer can be canceled before or during the counting process. The CYC\_TRANSFER\_CANCELLED\_EVENT is generated if such a cancellation occurs. This event serves as a notification that the cycle count transfer was terminated, and no further counting activities cancoccur.

### Field Mappings

The table lists the available Field Mappings related to cycle counts.

 
| Field Mapping | Description |
| --- | --- |
| CYC\_StoreID | Identifies the store conducting the cycle count. |
| CYC\_CycleCountID | Unique identifier for the cycle count event. |
| CYC\_CycleCountType | Specifies the type of cycle count (for example full, partial). |
| CYC\_CycleCountStatus | Status of the cycle count (for example planned, in progress, completed). |
| CYC\_CreatedFrom | Origin of the cycle count creation (for example manual entry, system generated). |
| CYC\_CycleCountDate | Date the cycle count is conducted. |
| CYC\_Name | Name assigned to the cycle count event. |
| CYC\_Description | Detailed description of the cycle count event. |
| CYC\_PartialCycleCountProductAttribute | Attribute used for partial cycle counts (for example category, brand). |
| CYC\_PartialCycleCountProductAttributeValues | Specific values of the attribute selected for partial cycle counts. |
| CYC\_ProductCategories | Categories of products included in the cycle count. |
| CYC\_ProductIDs | IDs of products included in the cycle count. |
| CYC\_CreatedBy | Identifier of the user who created the cycle count record. |
| CYC\_UpdatedBy | Identifier of the user who last updated the cycle count record. |
| CYC\_StartedByStoreAssociateID | Store associate ID of who started the cycle count. |
| CYC\_UpdatedByStoreAssociateID | Store associate ID who last updated the cycle count. |
| CYC\_ExpectedQuantity | Total expected quantity of items before the cycle count. |
| CYC\_ExternalReferenceID | External reference ID linked to the cycle count (if applicable). |
| CYC\_CountedQuantity | Total quantity of items counted during the cycle count. |
| CYC\_ExpectedProductValue | Total expected value of products before the cycle count. |
| CYC\_CountedProductValue | Total value of products counted during the cycle count. |
| CYC\_VariancePercentageQuantity | Percentage variance between expected and counted quantities. |
| CYC\_VariancePercentageProductValue | Percentage variance between expected and counted product values. |
| CYC\_VarianceQuantity | Difference between the expected and counted quantities. |
| CYC\_VarianceProductValue | Difference between the expected and counted product values. |
| CYC\_email | Email associated with the cycle count event or contact. |
| CYC\_EventType | Type of event triggering the cycle count (if applicable). |
| CYC\_StartTimeStamp | Timestamp of the cycle count that started. |
| CYC\_ProductID | ID of a specific product involved in the cycle count. |
| CYC\_GTIN | Global Trade Item Number of the product involved in the cycle count. |
| CYC\_ProductTitle | Title or name of the product involved in the cycle count. |
| CYC\_ProductImageURL | URL of the product image involved in the cycle count. |
| CYC\_Color | Color attribute of the product involved in the cycle count. |
| CYC\_Size | Size attribute of the product involved in the cycle count. |
| CYC\_UnitProductValue | Unit value of the product involved in the cycle count. |
| CYC\_Excluded | Indicates if the product is excluded from the cycle count (true/false). |
| CYC\_ReasonCode | Code representing the reason for a variance or exclusion in the cycle count. |
| CYC\_CreatedTimeStamp | Timestamp of the cycle count record that was created. |
| CYC\_ModifiedTimeStamp | Timestamp of the cycle count record that was last modified. |
| CYC\_ReasonText | Text explanation for the reason code assigned to a variance or exclusion. |
| CYC\_ScannedProductSerialNumbers | Serial numbers of scanned products during the cycle count. |
| CYC\_ItemVariancePercentageQuantity | Item-level percentage variance between expected and counted quantities. |
| CYC\_ItemVariancePercentageProductValue | Item-level percentage variance between expected and counted product values. |
| CYC\_ItemVarianceQuantity | Item-level difference between the expected and counted quantities. |
| CYC\_ItemVarianceProductValue | Item-level difference between the expected and counted product values. |
| CYC\_ItemExpectedQuantity | Expected quantity of a specific item before the cycle count. |
| CYC\_ItemCountedQuantity | Counted quantity of a specific item during |
| CYC\_ItemExpectedProductValue | Expected value of quantity of a specific item before the cycle count. |
| CYC\_ItemCountedProductValue | Counted value quantity of a specific item during |
| CYC\_ItemRecountCount | Number of times cycle count has been recounted |
| CYC\_SerialNumbers | Serial numbers of product, if applicable. |

## Inventory Adjustment Events

This event occurs if an adjustment has been made to a product.

For more information about inventory adjustments, refer to [Managing Inventory: Inventory Adjustment Batch](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_managing_inventory_adjustment_batch.htm&release=264.0.0&type=5 "Adjust inventory counts for your store items in Point of Sale CMS and gain better insights into the adjustments via reports.").

### Field Mappings

The table lists the available Field Mappings related to inventory adjustments.

 
| Field Mapping | Description |
| --- | --- |
| INA\_EventType | Identifies the type of inventory adjustment event (for example Inventory\_Adjustment). |
| INA\_StoreID | The ID of the store where the inventory adjustment takes place. |
| INA\_ProductID | The ID of the product subject to inventory adjustment. |
| INA\_ProductTitle | The title or name of the product being adjusted. |
| INA\_ProductImageURL | The URL for the image of the product being adjusted. |
| INA\_Color | The color of the product being adjusted, if applicable. |
| INA\_Size | The size of the product being adjusted, if applicable. |
| INA\_CountedQuantity | The quantity of the product after adjustment. |
| INA\_StartedByStoreAssociateID | The ID of the store associate who initiated the inventory adjustment. |
| INA\_UpdatedByStoreAssociateID | The ID of the store associate who last updated the inventory adjustment record. |
| INA\_CreatedTimeStamp | The timestamp that the inventory adjustment record was created. |
| INA\_ModifiedTimeStamp | The timestamp that the inventory adjustment record was last modified. |
| INA\_Reason | A code identifying the reason for the inventory adjustment (for example correction, damage). |
| INA\_ReasonText | A textual description of the reason for the inventory adjustment. |
| INA\_Gtin | The Global Trade Item Number (GTIN) of the product being adjusted. |
| INA\_ScannedProductSerialNumbers | The serial numbers of the product being adjusted, if scanned during the process. |
| INA\_ID | The unique identifier for the inventory adjustment record. |
| INA\_ItemHierarchyId | Identifies the hierarchy level or category of the product within the inventory system. |
| INA\_SerialNumbers | Serial numbers of product, if applicable. |

## Inventory Bucket Adjustment Events

This event occurs if an adjustment to an inventory bucket is made for a product.

For more information about these events, refer to [Inventory Movement via POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_manage_inventory.htm&release=264.0.0&type=5 "Use the Inventory Movement feature to access a product's current availability and adjust inventory buckets.").

### Field Mappings

The table lists the available Field Mappings related to inventory bucket adjustments.

 
| Field Mapping | Description |
| --- | --- |
| INBA\_StoreId | Exports the store ID where inventory adjustments occurred. |
| INBA\_ProductId | Exports the ID of the adjusted product in inventory. |
| INBA\_QuantityOnHand | Exports the current total available quantity of the product in the store. |
| INBA\_Quantity | Exports the quantity change for the product during the adjustment event. |
| INBA\_AllocatedQuantity | Exports the quantity of the product allocated for orders. |
| INBA\_QuantityInTransit | Exports the quantity of the product en route to the store. |
| INBA\_QuantityOnOrder | Exports the quantity of the product ordered from suppliers but not yet received. |
| INBA\_FloorDemoQuantity | Exports the quantity of the product reserved for in-store demos. |
| INBA\_NotForSaleQuantity | Exports the quantity of the product not available for sale (for example damaged, reserved). |
| INBA\_ReturnedItemsQuantity | Exports the quantity of returned products awaiting restocking or processing. |
| INBA\_SafetyStockQuantity | Exports the minimum stock level maintained to prevent stockouts (safety stock). |

## Purchase Order Inventory Events

Track the lifecycle of purchase order transfers, ​​which helps to analyze purchase order data and manage inventory effectively

### PO\_TRANSFER\_STARTED\_EVENT

This event marks the initiation of a purchase order transfer, indicating that the process of transferring items from one location to another has commenced.

### PO\_TRANSFER\_COMPLETED\_EVENT

If you confirm a created purchase order on the POS app, this event is triggered. It means that the first steps in making the purchase order are done and the purchase order is ready to process further.

### PO\_TRANSFER\_SHIPPED\_EVENT

This event is generated if items from a purchase order transfer are shipped from the source location to their intended destination.

### PO\_TRANSFER\_RECEIVED\_EVENT

When the transferred items are received, this event confirms that the items were accepted and received at the designated location.

### PO\_TRANSFER\_ERRORED\_EVENT

In case of any errors or issues during a purchase order transfer, this event is triggered to alert relevant parties about the encountered problems.

### PO\_TRANSFER\_CANCELLED\_EVENT

If a client decides to cancel a purchase order transfer, this event indicates the termination of the transfer process.

### Field Mappings

The table lists the available Field Mappings related to purchase orders.

 
| Field Mapping | Description |
| --- | --- |
| PO\_TransferType | Specifies the type of purchase order event (for example PO\_TRANSFER\_CANCELLED\_EVENT) |
| PO\_InventoryTransferID | A unique identifier for the inventory transfer linked to the purchase order. |
| PO\_ToID | The ID of the destination location (for example store, warehouse) for the inventory being ordered. |
| PO\_ProductCount | The total number of different products included in the purchase order. |
| PO\_CreatedOn | The date and time that the purchase order was created. |
| PO\_ProductID | The ID of a specific product included in the purchase order. |
| PO\_ProductTitle | The title or name of the product ordered. |
| PO\_QuantityOrdered | The quantity of the product ordered in the purchase order. |
| PO\_CostPrice | The cost price of a unit of the product as specified in the purchase order. |
| PO\_CasePackQuantity | The quantity of units in each case pack of the product ordered. |
| PO\_TotalCost | The total cost of the purchase order, calculated as the sum of the cost price of all products ordered. |

## Store-to-Store Inventory Transfer Events

Maintain accurate inventory and track the movement of goods with a comprehensive view of each transfer.

### STS\_TRANSFER\_STARTED\_EVENT

After a store associate creates or closes a new transfer, STS\_TRANSFER\_STARTED\_EVENT is triggered. If you decide to listen to this event, a file is created on the destination site to indicate that a new store transfer started.

### STS\_TRANSFER\_COMPLETED\_EVENT

The STS\_TRANSFER\_COMPLETED\_EVENT occurs when the transfer is received at the destination store. This event signifies that the entire transfer process, from the source store to the destination store, was finalized without any issues.

### STS\_TRANSFER\_SHIPPED\_EVENT

If the store transfer is shipped from the source store to the destination store, the STS\_TRANSFER\_SHIPPED\_EVENT is generated. This event indicates that the items are now in transit to their destination.

### STS\_TRANSFER\_CANCELLED\_EVENT

In cases where a store transfer needs to be canceled for any reason, the STS\_TRANSFER\_CANCELLED\_EVENT is triggered. This event informs all relevant parties that the transfer was canceled, with no further action taken to complete it.

### STS\_TRANSFER\_ERRORED\_EVENT

In situations where errors or issues occur during the store transfer process, the STS\_TRANSFER\_ERRORED\_EVENT is triggered. This event alerts relevant parties about problems or failures encountered during the transfer.

### Field Mappings

The table lists the available Field Mappings related to store-to-store transfers.

 
| Field Mapping | Description |
| --- | --- |
| STS\_EventType | Type of event associated with the store-to-store transfer, such as creation, update, or cancellation. |
| STS\_TransferType | Indicates the transfer, typically labeled as "Store to Store". |
| STS\_InventoryTransferID | Unique identifier for the inventory transfer associated with the store-to-store transfer. |
| STS\_OrderID | Unique identifier of the order related to this store-to-store transfer. |
| STS\_PONumber | Purchase order number that the store-to-store transfer is fulfilling or associated with. |
| STS\_BillOfLadingID | Identification number found on the Bill of Lading, a legal document between the shipper and carrier. |
| STS\_TrackingNumber | Tracking number provided by the shipping carrier for the transfer. |
| STS\_FromID | Identifier of the location or store from which the goods are being transferred. |
| STS\_ToID | Identifier of the destination store to which the goods are being transferred. |
| STS\_ProductCount | Total number of different products included in the store-to-store transfer. |
| STS\_ProductImageLinks | URLs linking to images of the products included in the store-to-store transfer. |
| STS\_Status | Current status of the store-to-store transfer, such as pending, in transit, or received. |
| STS\_CreatedOn | Date and time that the store-to-store transfer was created. |
| STS\_DueOn | Expected date on which the transferred goods arrive at the destination store. |
| STS\_LastProcessedById | Unique identifier of the last user who processed the store-to-store transfer. |
| STS\_LastProcessedByName | Name of the last user who processed the store-to-store transfer. |
| STS\_UpdatedOn | Date and time that the store-to-store transfer was last updated. |
| STS\_VendorID | Unique identifier of the vendor involved, if applicable. |
| STS\_ReceivedOn | Date and time that the transferred goods were received at the destination store. |
| STS\_CancelledOn | Date and time that the store-to-store transfer was canceled, if applicable. |
| STS\_ExportDate | Date on which the store-to-store transfer data was exported from the system. |
| STS\_ItemStatus | Status of individual items within the store-to-store transfer, such as transferred, received, or canceled. |
| STS\_TransferID | Unique identifier for the transfer transaction associated with the store-to-store transfer. |
| STS\_PalletID | Identification number of the pallet used in the transfer. |
| STS\_CartonID | Identification number of the carton used in the transfer. |
| STS\_ProductID | Unique identifier for each product listed in the store-to-store transfer. |
| STS\_ProductTitle | Title or name of the product being transferred. |
| STS\_ProductImageURL | URL of the image representing the product being transferred. |
| STS\_QuantityOrdered | Quantity of the product originally ordered for the transfer. |
| STS\_QuantityTransferred | Quantity of the product that's been transferred to the destination store. |
| STS\_QuantityReceived | Quantity of the product that's been received by the destination store. |
| STS\_Shipper | Company or individual responsible for shipping the transferred goods. |
| STS\_ShippedOn | Date and time that the goods were shipped to the destination store. |
| STS\_ItemTrackingNumber | Tracking number associated with a specific item in the transfer. |
| STS\_EstimatedDeliveryOn | Estimated date of delivery for the transferred goods. |
| STS\_DeliveredOn | Actual date on which the transferred goods were delivered to the destination store. |
| STS\_ReceivedBy | Individual or department that received the transferred goods at the destination store. |
| STS\_ReasonCode | Code that explains the reason for any adjustments or discrepancies. |
| STS\_ReasonText | Text description accompanying the reason code, explaining the context or details. |
| STS\_Color | Color spec of the product, if applicable. |
| STS\_Size | Size spec of the product, if applicable. |
| STS\_GTIN | Global Trade Item Number, a unique identifier for trade items developed by GS1. |
| STS\_ExternalDocNumber | Reference number to an external document related to the store-to-store transfer. |
| STS\_ExternalLineNumber | Line number from an external document that correlates with a specific item in the transfer. |
| STS\_Description | Detailed description of the store-to-store transfer or items within it. |
| STS\_SerialNumbers | Serial numbers of the products being transferred, if applicable. |