---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f87f385528d86ddc71ea1356bd4078f1a493d3510f8f8ff20a5c042823150d8
title: Get Inventory Allocation Location Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-get-inventory-allocation-location-data.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-get-inventory-allocation-location-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 582ddc3698f3a81f0e3d5735ffb4008dad9846916c47dc0047da7a960c1d5685
products:
  - Manufacturing
---

# Get Inventory Allocation Location Data

Allocation data associated to each location for the line item id.

## JSON Example


```nolang
{
  "locationId": "131SB000000VwnhYAC",
  "locationName": "Hyderabad",
  "availableQuantity": 100,
  "reservedQuantity": 12,
  "instanceReservations": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`availableQuantity`|Double|Quantity available at location.|Big, 66.0|66.0|
|`instanceReservations`|[Get Inventory Allocation Instance Reservation](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-get-inventory-allocation-instance-reservation.md)[]|Instance reservations for unbatched serialized products at this location. Only populated when instance reservations exist for the location allocation.|Big, 67.0|67.0|
|`locationId`|String|Location Id for the allocation.|Big, 66.0|66.0|
|`locationName`|String|Location Name.|Big, 66.0|66.0|
|`reservedQuantity`|Double|Quantity reserved for allocation.|Big, 66.0|66.0|

