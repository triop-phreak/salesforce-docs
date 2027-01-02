---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c6094388f4ef9bb1a990f2674ac6f4360a47a97a30a2becb33f3a7c54af6d90
title: Get Inventory Allocation Instance Reservation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-get-inventory-allocation-instance-reservation.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-get-inventory-allocation-instance-reservation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d44de1b0764ebec4ae7a974f8954b9d884de2e9ba1d441f3343295e67fd8a700
products:
  - Manufacturing
---

# Get Inventory Allocation Instance Reservation

Instance-level reservation for a serialized product not in a batch.

## JSON Example


```nolang
{
  "instanceReservationId": "instRes123",
  "itemInstanceId": "serial123",
  "itemInstanceType": "SerializedProduct",
  "serialNumber": "SN-12345",
  "status": "Allocated",
  "reservationDate": "2025-02-08T10:00:00Z",
  "isAutoReserved": false
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`instanceReservationId`|String|Unique identifier for the instance reservation.|Big, 67.0|67.0|
|`isAutoReserved`|Boolean|Whether the reservation was created automatically.|Big, 67.0|67.0|
|`itemInstanceId`|String|Id of the item instance (e.g. serialized product instance).|Big, 67.0|67.0|
|`itemInstanceType`|String|Type of the item instance (e.g. SerializedProduct).|Big, 67.0|67.0|
|`reservationDate`|String|When the reservation was created.|Big, 67.0|67.0|
|`serialNumber`|String|Serial number of the serialized product.|Big, 67.0|67.0|
|`status`|String|Reservation status (e.g. Allocated).|Big, 67.0|67.0|

