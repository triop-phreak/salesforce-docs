---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caedb5d9b0a94fcefb715f66d3901d152817b0ce57f2d4ea58a9c4f1385f188e
title: Create Trip List Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_create_trip_list_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_create_trip_list_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0a9c979da59a20c921cd8400434dbff77c1c46de6d368f8268a7a588a4e0edd
products:
  - Consumer Goods
---
# Create Trip List Input

Input representation to create a trip list for retail visit planning.

## JSON Example

```
{
  "name": "West Region Weekly Trip",
  "description": "Weekly trip for West region",
  "type": "Weekly",
  "responsibleUserId": "005xx0000000001AAA",
  "internalOrgUnitId": "0gJxx00000000srEAA",
  "selectedDate": "2026-08-17",
  "validFrom": "2026-08-01",
  "validThru": "2026-12-31",
  "usageType": "Retail"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`name`|String|Trip List Name.|Required|68.0|
|`description`|String|Trip List Description.|Optional|68.0|
|`type`|String|Trip List Type (Frequency).|Required|68.0|
|`responsibleUserId`|String|ID of the responsible user.|Required|68.0|
|`internalOrgUnitId`|String|ID of the Internal Organization Unit.|Required|68.0|
|`selectedDate`|String|Selected date for visit week calculation (for example, 2026-03-14).|Required|68.0|
|`validFrom`|String|Valid From Date (for example, 2024-01-01).|Required|68.0|
|`validThru`|String|Valid Through Date (for example, 2024-01-01).|Required|68.0|
|`usageType`|String|Usage Type for the trip list (defaults to 'Retail' if not provided).|Optional|68.0|
