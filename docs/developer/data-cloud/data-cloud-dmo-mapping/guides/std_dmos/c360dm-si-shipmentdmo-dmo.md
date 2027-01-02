---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65a4878301a36b338697feb98f445587c23497203d6bb35237a88ac662133409
title: Shipment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-shipmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shipmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6298b6088efd0c9f9ef4636d4317dd2eba12b76bcafc2a606d97f6ac26750a3e
products:
  - Data 360
---
# Shipment DMO

A quantity of goods sent together to a place, or the act of sending them

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `Shipment_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DeliveredToId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **DeliveredToId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **DestinationLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **FulfillmentOrderId** has a FOREIGNKEY relationship with the [Fulfillment Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentorderdmo-dmo.md) `Id` field.
- **ReturnOrderId** has a FOREIGNKEY relationship with the [Return Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-returnorderdmo-dmo.md) `Id` field.
- **SalesOrderDeliveryGroupId** has a FOREIGNKEY relationship with the [Sales Order Delivery Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdeliverygroupdmo-dmo.md) `Id` field.
- **SalesOrderId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.
- **ShipFromAddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **ShipToAddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **SourceLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [ActualDeliveryDateTime](#actualdeliverydatetime)
- [CarrierTrackingNumber](#carriertrackingnumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeliveredToId](#deliveredtoid)
- [DeliveryMethod](#deliverymethod)
- [Description](#description)
- [DestinationLocationId](#destinationlocationid)
- [EstimatedDeliveryDateTime](#estimateddeliverydatetime)
- [FulfillmentOrderId](#fulfillmentorderid)
- [GiftMessageText](#giftmessagetext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsGift](#isgift)
- [KQ_DeliveredToId](#kq_deliveredtoid)
- [KQ_DestinationLocationId](#kq_destinationlocationid)
- [KQ_FulfillmentOrderId](#kq_fulfillmentorderid)
- [KQ_Id](#kq_id)
- [KQ_ReturnOrderId](#kq_returnorderid)
- [KQ_SalesOrderDeliveryGroupId](#kq_salesorderdeliverygroupid)
- [KQ_SalesOrderId](#kq_salesorderid)
- [KQ_ShipFromAddressId](#kq_shipfromaddressid)
- [KQ_ShipToAddressId](#kq_shiptoaddressid)
- [KQ_SourceLocationId](#kq_sourcelocationid)
- [ReturnOrderId](#returnorderid)
- [SalesOrderDeliveryGroupId](#salesorderdeliverygroupid)
- [SalesOrderId](#salesorderid)
- [ScheduledDeliveryDateTime](#scheduleddeliverydatetime)
- [ShipFromAddressId](#shipfromaddressid)
- [ShipmentDate](#shipmentdate)
- [ShipmentName](#shipmentname)
- [ShipmentNumber](#shipmentnumber)
- [ShipmentStatus](#shipmentstatus)
- [ShippingMethod](#shippingmethod)
- [ShipToAddressId](#shiptoaddressid)
- [ShipToName](#shiptoname)
- [SourceLocationId](#sourcelocationid)
- [SpecialInstructionsText](#specialinstructionstext)
- [TotalItemsQuantity](#totalitemsquantity)
- [TrackingUrl](#trackingurl)

### ActualDeliveryDateTime

- **Field API Name:** `ActualDeliveryDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the actual delivery date time.

### CarrierTrackingNumber

- **Field API Name:** `CarrierTrackingNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the carrier tracking number.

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

### DeliveredToId

- **Field API Name:** `DeliveredToId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeliveryMethod

- **Field API Name:** `DeliveryMethod__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the delivery method.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### DestinationLocationId

- **Field API Name:** `DestinationLocationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EstimatedDeliveryDateTime

- **Field API Name:** `EstimatedDeliveryDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the estimated delivery date time.

### FulfillmentOrderId

- **Field API Name:** `FulfillmentOrderId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GiftMessageText

- **Field API Name:** `GiftMessageText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the gift message text.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsGift

- **Field API Name:** `IsGift__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is gift (true) or not (false).

### KQ_DeliveredToId

- **Field API Name:** `KQ_DeliveredToId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DeliveredToId

### KQ_DestinationLocationId

- **Field API Name:** `KQ_DestinationLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DestinationLocationId

### KQ_FulfillmentOrderId

- **Field API Name:** `KQ_FulfillmentOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FulfillmentOrderId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReturnOrderId

- **Field API Name:** `KQ_ReturnOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReturnOrderId

### KQ_SalesOrderDeliveryGroupId

- **Field API Name:** `KQ_SalesOrderDeliveryGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderDeliveryGroupId

### KQ_SalesOrderId

- **Field API Name:** `KQ_SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderId

### KQ_ShipFromAddressId

- **Field API Name:** `KQ_ShipFromAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShipFromAddressId

### KQ_ShipToAddressId

- **Field API Name:** `KQ_ShipToAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShipToAddressId

### KQ_SourceLocationId

- **Field API Name:** `KQ_SourceLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceLocationId

### ReturnOrderId

- **Field API Name:** `ReturnOrderId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SalesOrderDeliveryGroupId

- **Field API Name:** `SalesOrderDeliveryGroupId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SalesOrderId

- **Field API Name:** `SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ScheduledDeliveryDateTime

- **Field API Name:** `ScheduledDeliveryDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the scheduled delivery date time.

### ShipFromAddressId

- **Field API Name:** `ShipFromAddressId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShipmentDate

- **Field API Name:** `ShipmentDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the shipment date in the YYYY-MM-DD format.

### ShipmentName

- **Field API Name:** `ShipmentName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the shipment name.

### ShipmentNumber

- **Field API Name:** `ShipmentNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the shipment number.

### ShipmentStatus

- **Field API Name:** `ShipmentStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the shipment status.

### ShippingMethod

- **Field API Name:** `ShippingMethod__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the shipping method.

### ShipToAddressId

- **Field API Name:** `ShipToAddressId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShipToName

- **Field API Name:** `ShipToName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ship to name.

### SourceLocationId

- **Field API Name:** `SourceLocationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SpecialInstructionsText

- **Field API Name:** `SpecialInstructionsText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the special instructions text.

### TotalItemsQuantity

- **Field API Name:** `TotalItemsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the quantity for this record.

### TrackingUrl

- **Field API Name:** `TrackingUrl__c`
- **Data Type:** URL
- **Description:** The URL for tracking url.
